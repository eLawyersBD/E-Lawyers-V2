import { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import Fuse from 'fuse.js';
import { blogData as staticBlogData, categories, categoryImages } from '../data';

const postsPerPage = 6;

export const cosineSimilarity = (vecA: number[], vecB: number[]) => {
  if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);
  return magnitude === 0 ? 0 : dotProduct / magnitude;
};


const processAdvancedQuery = (query: string) => {
  if (!query) return "";
  let processed = query;
  // Replace OR with |
  processed = processed.replace(/\s+OR\s+/g, ' | ');
  // Replace NOT with ! (Fuse expects ! at the start of the word)
  processed = processed.replace(/\s+NOT\s+/g, ' !');
  // Replace AND with space (Fuse default)
  processed = processed.replace(/\s+AND\s+/g, ' ');
  return processed;
};

export const useBlogData = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "All";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const [customBlogPosts, setCustomBlogPosts] = useState<any[]>(() => {
    const saved = localStorage.getItem('custom_blog_posts');
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoadingPosts, setIsLoadingPosts] = useState(() => {
    const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    return !isLocalDev;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSemanticOnly, setIsSemanticOnly] = useState(false);
  const [isSemanticSearching, setIsSemanticSearching] = useState(false);
  const [queryEmbedding, setQueryEmbedding] = useState<number[] | null>(null);
  const [postEmbeddings, setPostEmbeddings] = useState<Record<number, number[]>>({});
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);

  // Sync customBlogPosts to localStorage
  useEffect(() => {
    localStorage.setItem('custom_blog_posts', JSON.stringify(customBlogPosts));
  }, [customBlogPosts]);

  // Load persisted posts from Firestore on production
  useEffect(() => {
    const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocalDev) {
      const loadFirestorePosts = async () => {
        setIsLoadingPosts(true);
        try {
          const { collection, getDocs, orderBy, query } = await import("firebase/firestore");
          const { db } = await import("../firebase");
          const q = query(collection(db, "quickBlogPosts"), orderBy("id", "desc"));
          const snap = await getDocs(q);
          if (!snap.empty) {
            const firestorePosts = snap.docs.map(doc => ({ ...doc.data() as any }));
            setCustomBlogPosts(firestorePosts);
          }
        } catch (err) {
          console.warn("Could not load Firestore posts:", err);
        } finally {
          setIsLoadingPosts(false);
        }
      };
      loadFirestorePosts();
    }
  }, []);

  const blogData = useMemo(() => {
    const publishedCustom = customBlogPosts
      .filter(p => p.status === "Published")
      .map((post, index) => {
        const activeCategoryImages = categoryImages[post.category as keyof typeof categoryImages] || categoryImages["Corporate Structuring & Licensing"];
        const imgId = activeCategoryImages[index % activeCategoryImages.length];
        const height = 500 + index;
        const defaultImage = `https://images.unsplash.com/photo-${imgId}?auto=format&fit=crop&q=80&w=800&h=${height}`;
        const finalImages = post.customImages && post.customImages.length > 0
          ? [...post.customImages, defaultImage]
          : (post.img ? [post.img, defaultImage] : [defaultImage]);
        const staticPost = staticBlogData.find(sp => Number(sp.id) === Number(post.id));
        const isPinned = post.isPinned !== undefined ? post.isPinned : (staticPost ? staticPost.isPinned : false);
        return {
          ...post,
          isPinned,
          images: finalImages,
          img: finalImages[0],
          author: post.author || "Admin",
          date: post.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          readTime: post.readTime || "5 min read",
          tags: post.tags || ["Bangladesh Law", post.category.split(' ')[0], "Compliance"]
        };
      });
    const nonOverriddenStatic = staticBlogData.filter(
      sp => !publishedCustom.some(cp => Number(cp.id) === Number(sp.id))
    );
    return [...publishedCustom, ...nonOverriddenStatic];
  }, [customBlogPosts]);

  // Set category URL param helper
  const setSelectedCategory = (category: string) => {
    const params = new URLSearchParams(searchParams);
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    params.set("page", "1");
    setSearchParams(params, { replace: true });
  };

  // Set page URL param helper
  const setCurrentPage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }
    setSearchParams(params, { replace: true });
  };

  // Fuse.js Index
  const fuse = useMemo(() => {
    return new Fuse(blogData, {
      keys: ['title', 'intro', 'category', 'tags', 'content'],
      threshold: 0.4,
      distance: 100,
      includeMatches: true,
      useExtendedSearch: true,
    });
  }, [blogData]);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Get semantic search embedding
  useEffect(() => {
    const fetchQueryEmbedding = async () => {
      if (debouncedSearchQuery.trim().length > 3) {
        setIsSemanticSearching(true);
        try {
          const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
          const apiEndpoint = isLocal ? "/api/embed" : "https://elawyersbd.com/api/embed";

          const response = await fetch(apiEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: debouncedSearchQuery })
          });

          if (!response.ok) {
            throw new Error("Failed to fetch query embedding");
          }

          const data = await response.json();
          if (data.embedding) {
            setQueryEmbedding(data.embedding);
          }
        } catch (error) {
          console.error("Error fetching query embedding:", error);
        } finally {
          setIsSemanticSearching(false);
        }
      } else {
        setQueryEmbedding(null);
      }
    };
    fetchQueryEmbedding();
  }, [debouncedSearchQuery]);

  // Suggestions blender
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const processedQuery = processAdvancedQuery(searchQuery);
      const results = fuse.search(processedQuery);
      let finalSuggestions = results.map(r => ({ ...r.item, searchScore: 1 - (r.score || 0), searchType: 'keyword' }));

      if (queryEmbedding && Object.keys(postEmbeddings).length > 0) {
        const semanticResults = blogData.map(post => ({
          ...post,
          searchScore: cosineSimilarity(queryEmbedding, postEmbeddings[post.id] || []),
          searchType: 'semantic'
        }))
        .filter(post => post.searchScore > 0.65)
        .sort((a, b) => b.searchScore - a.searchScore);

        const merged = [...finalSuggestions];
        semanticResults.forEach(semPost => {
          const existingIdx = merged.findIndex(p => p.id === semPost.id);
          if (existingIdx === -1) {
            merged.push(semPost);
          } else if (semPost.searchScore > merged[existingIdx].searchScore) {
            merged[existingIdx] = semPost;
          }
        });
        
        finalSuggestions = merged.sort((a, b) => b.searchScore - a.searchScore);
      }

      setSuggestions(finalSuggestions.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [searchQuery, fuse, queryEmbedding, postEmbeddings]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogData.forEach(post => {
      post.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [blogData]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedCategory("All");
    setStartDate("");
    setEndDate("");
    setSelectedTags([]);
    setIsSemanticOnly(false);
    setCurrentPage(1);
  };

  const filteredPosts = useMemo(() => {
    let results = searchQuery.trim() ? blogData : blogData.filter(post => !post.isPinned);

    if (selectedCategory !== "All") {
      results = results.filter(post => post.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const processedQuery = processAdvancedQuery(searchQuery);
      const fuseResults = fuse.search(processedQuery);
      let baseResults = fuseResults.map(r => ({ 
        ...r.item, 
        searchScore: 1 - (r.score || 0),
        searchType: 'keyword' as const
      }));

      if (queryEmbedding && Object.keys(postEmbeddings).length > 0) {
        const semanticResults = blogData.map(post => {
          const score = cosineSimilarity(queryEmbedding, postEmbeddings[post.id] || []);
          return {
            ...post,
            searchScore: score,
            searchType: 'semantic' as const,
            relevanceScore: Math.round(score * 100)
          };
        })
        .filter(post => post.searchScore > (isSemanticOnly ? 0.5 : 0.65));

        if (isSemanticOnly) {
          results = semanticResults.sort((a, b) => b.searchScore - a.searchScore);
        } else {
          const mergedMap = new Map();
          baseResults.forEach(p => mergedMap.set(p.id, p));
          semanticResults.forEach(p => {
            if (!mergedMap.has(p.id)) {
              mergedMap.set(p.id, p);
            } else {
              const existing = mergedMap.get(p.id);
              const combinedScore = Math.max(existing.searchScore, p.searchScore) + (p.searchScore * 0.3);
              mergedMap.set(p.id, {
                ...existing,
                searchScore: combinedScore,
                searchType: p.searchScore > existing.searchScore ? 'semantic' : 'keyword',
                relevanceScore: Math.round(p.searchScore * 100)
              });
            }
          });
          results = Array.from(mergedMap.values()).sort((a, b) => b.searchScore - a.searchScore);
        }
      } else {
        results = baseResults.sort((a, b) => b.searchScore - a.searchScore);
      }

      if (selectedCategory !== "All") {
        results = results.filter(post => post.category === selectedCategory);
      }
    }

    if (startDate || endDate) {
      results = results.filter(post => {
        const postDate = new Date(post.date);
        const start = startDate ? new Date(startDate) : new Date(0);
        const end = endDate ? new Date(endDate) : new Date();
        return postDate >= start && postDate <= end;
      });
    }

    if (selectedTags.length > 0) {
      results = results.filter(post => 
        selectedTags.every(tag => post.tags?.includes(tag))
      );
    }

    if (searchQuery.trim()) {
      return results;
    } else {
      const sorted = [...results].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      if (selectedCategory === "All" && !startDate && !endDate && selectedTags.length === 0) {
        return sorted.slice(3);
      }
      return sorted;
    }
  }, [blogData, searchQuery, selectedCategory, fuse, startDate, endDate, queryEmbedding, postEmbeddings, isSemanticOnly]);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    customBlogPosts,
    setCustomBlogPosts,
    blogData,
    isLoadingPosts,
    searchQuery,
    setSearchQuery,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    selectedCategory,
    setSelectedCategory,
    currentPage,
    setCurrentPage,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    selectedTags,
    toggleTag,
    isSemanticOnly,
    setIsSemanticOnly,
    allTags,
    filteredPosts,
    currentPosts,
    totalPages,
    paginate,
    clearAllFilters,
    isSemanticSearching,
    debouncedSearchQuery,
    queryEmbedding,
    postEmbeddings,
    setPostEmbeddings,
    suggestionRef,
    searchInputRef
  };
};
