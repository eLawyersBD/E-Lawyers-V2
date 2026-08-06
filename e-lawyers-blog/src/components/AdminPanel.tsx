import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Loader2, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  FileCheck,
  Image as ImageIcon,
  Copy,
  ArrowLeft,
  MessageSquare,
  User,
  Layers,
  ChevronRight,
  Send,
  Upload
} from 'lucide-react';
import { Type } from "@google/genai";

interface RichTextEditorProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  const executeCommand = (command: string, arg?: string) => {
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 transition-all focus-within:ring-2 focus-within:ring-blue-500">
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => executeCommand('bold')}
          className="px-2 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded font-black text-xs min-w-[28px]"
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => executeCommand('italic')}
          className="px-2 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded italic text-xs min-w-[28px]"
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => executeCommand('underline')}
          className="px-2 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded underline text-xs min-w-[28px]"
          title="Underline"
        >
          U
        </button>
        <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1" />
        <button
          type="button"
          onClick={() => executeCommand('insertUnorderedList')}
          className="px-2 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-[10px] font-bold"
          title="Bullet List"
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => executeCommand('insertOrderedList')}
          className="px-2 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-[10px] font-bold"
          title="Numbered List"
        >
          1. List
        </button>
        <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1" />
        {['#000000', '#2563eb', '#16a34a', '#dc2626', '#d97706'].map(color => (
          <button
            key={color}
            type="button"
            onClick={() => executeCommand('foreColor', color)}
            className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600 focus:outline-none hover:scale-110 transition-transform cursor-pointer"
            style={{ backgroundColor: color }}
            title={`Text Color: ${color}`}
          />
        ))}
      </div>
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onBlur={handleInput}
        className="p-3 text-xs outline-none min-h-[100px] max-h-[300px] overflow-y-auto text-slate-800 dark:text-slate-200 leading-relaxed font-medium"
        placeholder={placeholder}
      />
    </div>
  );
};

interface AdminPanelProps {
  customBlogPosts: any[];
  setCustomBlogPosts: React.Dispatch<React.SetStateAction<any[]>>;
  setActiveTab: (tab: string) => void;
  setSelectedPost: (post: any) => void;
  staticBlogData: any[];
}

export default function AdminPanel({ 
  customBlogPosts, 
  setCustomBlogPosts, 
  setActiveTab,
  setSelectedPost,
  staticBlogData
}: AdminPanelProps) {
  const navigate = useNavigate();
  
  // --- Form States ---
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Tax & VAT Management");
  const [author, setAuthor] = useState("E-Lawyers Editorial Board");
  const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash");
  
  // --- UI Control States ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingCoverImg, setIsGeneratingCoverImg] = useState(false);
  const [isGeneratingCaseImg, setIsGeneratingCaseImg] = useState(false);
  const [coverImgLoaded, setCoverImgLoaded] = useState(false);
  const [caseImgLoaded, setCaseImgLoaded] = useState(false);
  const [activePreview, setActivePreview] = useState<any>(null);
  const [reviewComment, setReviewComment] = useState("");
  const [showExportModal, setShowExportModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isProcessingSeo, setIsProcessingSeo] = useState(false);
  const [isPolishing, setIsPolishing] = useState(false);
  const [isSavingToDb, setIsSavingToDb] = useState(false);

  // --- Custom Creator Form States ---
  const [customTitle, setCustomTitle] = useState("");
  const [customCategory, setCustomCategory] = useState("Tax & VAT Management");
  const [customAuthor, setCustomAuthor] = useState("E-Lawyers Editorial Board");

  // --- Image URL Input States ---
  const [coverUrlInput, setCoverUrlInput] = useState("");
  const [caseStudyUrlInput, setCaseStudyUrlInput] = useState("");
  const [infographicUrlInput, setInfographicUrlInput] = useState("");

  // --- Quick Post Form States ---
  const [qpTitle, setQpTitle] = useState("");
  const [qpTitleBn, setQpTitleBn] = useState("");
  const [qpCategory, setQpCategory] = useState("Tax & VAT Management");
  const [qpAuthor, setQpAuthor] = useState("E-Lawyers Editorial Board");
  const [qpDetails, setQpDetails] = useState("");
  const [qpDetailsBn, setQpDetailsBn] = useState("");
  const [qpImages, setQpImages] = useState(["", "", "", ""]);
  const [isQuickPosting, setIsQuickPosting] = useState(false);
  const [qpSuccess, setQpSuccess] = useState(false);
  const [qpError, setQpError] = useState("");

  useEffect(() => {
    if (activePreview) {
      setCoverUrlInput(activePreview.img || "");
      setCaseStudyUrlInput(activePreview.caseStudyImage || "");
      setInfographicUrlInput(activePreview.infographic || "");
    } else {
      setCoverUrlInput("");
      setCaseStudyUrlInput("");
      setInfographicUrlInput("");
    }
  }, [activePreview]);

  // --- Translation Editor & Overrides States ---
  const [editorLanguage, setEditorLanguage] = useState<'en' | 'bn'>("en");
  const [isEditing, setIsEditing] = useState(true);

  // --- Helpers for Editable Unified List ---
  const getEditablePostsList = () => {
    const list: any[] = [];
    staticBlogData.forEach(sp => {
      const customMatch = customBlogPosts.find(cp => Number(cp.id) === Number(sp.id));
      if (customMatch) {
        list.push({
          ...customMatch,
          _displayName: `[Static Override] ${customMatch.title} (${customMatch.status})`,
          _isStaticOverride: true
        });
      } else {
        list.push({
          ...sp,
          _displayName: `[Static] ${sp.title}`,
          _isStatic: true
        });
      }
    });

    customBlogPosts.forEach(cp => {
      const isStatic = staticBlogData.some(sp => Number(sp.id) === Number(cp.id));
      if (!isStatic) {
        list.push({
          ...cp,
          _displayName: `[Custom] ${cp.title} (${cp.status})`
        });
      }
    });

    return list;
  };

  // --- Handlers for Editor Inputs ---
  const handleFieldChange = (field: string, value: string, lang: 'en' | 'bn') => {
    setActivePreview((prev: any) => {
      if (!prev) return prev;
      if (lang === 'en') {
        return {
          ...prev,
          [field]: value
        };
      } else {
        return {
          ...prev,
          bengali: {
            ...prev.bengali || {},
            [field]: value
          }
        };
      }
    });
  };

  const handleStepChange = (index: number, value: string, lang: 'en' | 'bn') => {
    setActivePreview((prev: any) => {
      if (!prev) return prev;
      if (lang === 'en') {
        const newProcess = [...(prev.process || [])];
        newProcess[index] = value;
        return { ...prev, process: newProcess };
      } else {
        const newProcess = [...(prev.bengali?.process || [])];
        newProcess[index] = value;
        return {
          ...prev,
          bengali: {
            ...prev.bengali || {},
            process: newProcess
          }
        };
      }
    });
  };

  const handleAddStep = (lang: 'en' | 'bn') => {
    setActivePreview((prev: any) => {
      if (!prev) return prev;
      if (lang === 'en') {
        return {
          ...prev,
          process: [...(prev.process || []), ""]
        };
      } else {
        return {
          ...prev,
          bengali: {
            ...prev.bengali || {},
            process: [...(prev.bengali?.process || []), ""]
          }
        };
      }
    });
  };

  const handleDeleteStep = (index: number, lang: 'en' | 'bn') => {
    setActivePreview((prev: any) => {
      if (!prev) return prev;
      if (lang === 'en') {
        return {
          ...prev,
          process: (prev.process || []).filter((_: any, i: number) => i !== index)
        };
      } else {
        return {
          ...prev,
          bengali: {
            ...prev.bengali || {},
            process: (prev.bengali?.process || []).filter((_: any, i: number) => i !== index)
          }
        };
      }
    });
  };

  const handleCreateCustomPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const newPost = {
      id: Date.now(),
      title: customTitle,
      category: customCategory,
      author: customAuthor,
      intro: "",
      guidelines: "",
      deadlines: "",
      rates: "",
      documents: "",
      process: ["", ""],
      caseStudy: "",
      penalties: "",
      bengali: {
        title: "",
        intro: "",
        guidelines: "",
        deadlines: "",
        rates: "",
        documents: "",
        process: ["", ""],
        caseStudy: "",
        penalties: ""
      },
      status: "Draft",
      feedback: "",
      customImages: [],
      caseStudyImage: "",
      infographic: ""
    };

    setCustomBlogPosts(prev => [newPost, ...prev]);
    setActivePreview(newPost);
    setCustomTitle("");
    alert("New custom post draft created! You can now edit its details in the right column.");
  };

  const handleSaveImageUrl = (type: 'cover' | 'caseStudy' | 'infographic', url: string) => {
    if (!activePreview) return;
    setActivePreview((prev: any) => {
      if (type === 'cover') {
        return {
          ...prev,
          img: url,
          customImages: url ? [url] : []
        };
      } else if (type === 'caseStudy') {
        return {
          ...prev,
          caseStudyImage: url
        };
      } else {
        return {
          ...prev,
          infographic: url
        };
      }
    });
    alert("Image URL saved to the post draft! (Click 'Save to data.ts' to persist changes to the database)");
  };

  const [isUploading, setIsUploading] = useState<{ [key: string]: boolean }>({});

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'caseStudy' | 'infographic') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit.");
      return;
    }
    const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocalDev) {
      alert("Image uploads from local files are only supported in the local development environment (http://localhost:3005/admin) where the Node.js backend runs.\n\nOn the live site, please paste the image URL directly into the field, or manage the blog from your local server and deploy the updated static build.");
      return;
    }

    setIsUploading(prev => ({ ...prev, [type]: true }));

    const formData = new FormData();
    formData.append("file", file);

    try {
      const adminId = sessionStorage.getItem('admin_user_id') || "";
      const adminPass = sessionStorage.getItem('admin_password') || "";

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "x-admin-id": adminId,
          "x-admin-pass": adminPass,
        },
        body: formData,
      });

      const data = await response.json();
      if (response.ok && data.success) {
        if (type === 'cover') {
          setCoverUrlInput(data.url);
          handleSaveImageUrl('cover', data.url);
        } else if (type === 'caseStudy') {
          setCaseStudyUrlInput(data.url);
          handleSaveImageUrl('caseStudy', data.url);
        } else if (type === 'infographic') {
          setInfographicUrlInput(data.url);
          handleSaveImageUrl('infographic', data.url);
        }
        alert("Image uploaded to Cloudflare R2 successfully!");
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      alert(`Failed to upload image: ${err.message || "Unknown error"}`);
    } finally {
      setIsUploading(prev => ({ ...prev, [type]: false }));
    }
  };

  const categoriesList = [
    "Dispute Resolution & Litigation",
    "Tax & VAT Management",
    "Corporate Structuring & Licensing",
    "Finance & Accounting",
    "HR & Payroll Management",
    "Training & Academy"
  ];

  // --- API Call: Generate Blog Post ---
  const handleGeneratePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    try {
      const adminId = sessionStorage.getItem('admin_user_id') || "";
      const adminPass = sessionStorage.getItem('admin_password') || "";

      const adminPostSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          intro: { type: Type.STRING },
          guidelines: { type: Type.STRING },
          deadlines: { type: Type.STRING },
          rates: { type: Type.STRING },
          documents: { type: Type.STRING },
          process: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          caseStudy: { type: Type.STRING },
          penalties: { type: Type.STRING },
          bengali: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              intro: { type: Type.STRING },
              guidelines: { type: Type.STRING },
              deadlines: { type: Type.STRING },
              rates: { type: Type.STRING },
              documents: { type: Type.STRING },
              process: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              caseStudy: { type: Type.STRING },
              penalties: { type: Type.STRING }
            },
            required: ["title", "intro", "guidelines", "deadlines", "rates", "documents", "process", "caseStudy", "penalties"]
          }
        },
        required: ["title", "intro", "guidelines", "deadlines", "rates", "documents", "process", "caseStudy", "penalties", "bengali"]
      };

      const response = await fetch("/api/admin/generate-post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-id": adminId,
          "x-admin-pass": adminPass
        },
        body: JSON.stringify({
          topic,
          category,
          author,
          schema: adminPostSchema
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate blog post");
      }

      const resData = await response.json();

      if (resData.text) {
        const parsed = JSON.parse(resData.text);
        
        const newPost = {
          id: Date.now(),
          title: parsed.title,
          category: category,
          author: author,
          intro: parsed.intro,
          guidelines: parsed.guidelines,
          deadlines: parsed.deadlines,
          rates: parsed.rates,
          documents: parsed.documents,
          process: parsed.process,
          caseStudy: parsed.caseStudy,
          penalties: parsed.penalties,
          bengali: parsed.bengali,
          status: "Draft", // Status transitions: Draft -> Pending Review -> Published / Changes Requested
          feedback: "",
          customImages: [],
          caseStudyImage: ""
        };

        setActivePreview(newPost);
        setTopic("");
      }

    } catch (error: any) {
      console.error("Error generating post:", error);
      alert(`Error generating post: ${error.message || "Unknown error"}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // --- API Call: Generate Asset Image (Free Pollinations AI Endpoint) ---
  const handleGenerateImage = async (type: 'cover' | 'caseStudy') => {
    if (!activePreview) return;
    if (type === 'cover') {
      setIsGeneratingCoverImg(true);
      setCoverImgLoaded(false);
    } else {
      setIsGeneratingCaseImg(true);
      setCaseImgLoaded(false);
    }

    try {
      const imgPrompt = type === 'cover'
        ? `A professional, high-quality illustration for a legal blog post cover. Title: "${activePreview.title}". Style: Minimalist corporate digital art. Color theme: Professional slates, golds, and deep blues. No letters, words, or text in the image. High-end, clean aesthetics. Aspect ratio: 16:9.`
        : `A clean scene illustrating this case study: "${activePreview.caseStudy}". Professional digital art, corporate environment in Dhaka. No text or characters. Aspect ratio: 16:9.`;

      // Construct direct free tier image URL (Pollinations AI)
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(imgPrompt)}?width=1024&height=576&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;

      setActivePreview((prev: any) => {
        if (type === 'cover') {
          return {
            ...prev,
            img: url,
            customImages: [url]
          };
        } else {
          return {
            ...prev,
            caseStudyImage: url
          };
        }
      });

    } catch (error: any) {
      console.error("Error generating image:", error);
      // On error, clear the loading state for the correct image type
      if (type === 'cover') {
        setIsGeneratingCoverImg(false);
      } else {
        setIsGeneratingCaseImg(false);
      }
    }
  };

  // --- AI Helper Action: Auto-Tag and Generate SEO Metadata ---
  const handleAiAutoTagSeo = async () => {
    if (!activePreview) return;
    setIsProcessingSeo(true);
    try {
      const adminId = sessionStorage.getItem('admin_user_id') || "";
      const adminPass = sessionStorage.getItem('admin_password') || "";

      const seoSchema = {
        type: Type.OBJECT,
        properties: {
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          metaDescription: { type: Type.STRING },
          seoKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["tags", "metaDescription", "seoKeywords"]
      };

      const response = await fetch("/api/admin/generate-seo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-id": adminId,
          "x-admin-pass": adminPass
        },
        body: JSON.stringify({
          title: activePreview.title,
          intro: activePreview.intro,
          category: activePreview.category,
          schema: seoSchema
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate SEO metadata");
      }

      const resData = await response.json();

      if (resData.text) {
        const parsed = JSON.parse(resData.text);
        setActivePreview((prev: any) => {
          if (!prev) return prev;
          return {
            ...prev,
            tags: parsed.tags,
            metaDescription: parsed.metaDescription,
            seoKeywords: parsed.seoKeywords
          };
        });
        alert("AI successfully generated tags and SEO metadata!");
      }
    } catch (error: any) {
      console.error("Error generating SEO metadata:", error);
      alert(`SEO generation failed: ${error.message || "Unknown error"}`);
    } finally {
      setIsProcessingSeo(false);
    }
  };

  // --- AI Helper Action: Polish Draft Tone ---
  const handleAiPolishTone = async () => {
    if (!activePreview) return;
    setIsPolishing(true);
    try {
      const adminId = sessionStorage.getItem('admin_user_id') || "";
      const adminPass = sessionStorage.getItem('admin_password') || "";

      const polishSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          intro: { type: Type.STRING },
          guidelines: { type: Type.STRING },
          caseStudy: { type: Type.STRING },
          penalties: { type: Type.STRING }
        },
        required: ["title", "intro", "guidelines", "caseStudy", "penalties"]
      };

      const response = await fetch("/api/admin/polish-tone", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-id": adminId,
          "x-admin-pass": adminPass
        },
        body: JSON.stringify({
          fields: {
            title: editorLanguage === 'en' ? (activePreview.title || '') : (activePreview.bengali?.title || ''),
            intro: editorLanguage === 'en' ? (activePreview.intro || '') : (activePreview.bengali?.intro || ''),
            guidelines: editorLanguage === 'en' ? (activePreview.guidelines || '') : (activePreview.bengali?.guidelines || ''),
            caseStudy: editorLanguage === 'en' ? (activePreview.caseStudy || '') : (activePreview.bengali?.caseStudy || ''),
            penalties: editorLanguage === 'en' ? (activePreview.penalties || '') : (activePreview.bengali?.penalties || '')
          },
          language: editorLanguage,
          schema: polishSchema
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to polish tone");
      }

      const resData = await response.json();

      if (resData.text) {
        const parsed = JSON.parse(resData.text);
        setActivePreview((prev: any) => {
          if (!prev) return prev;
          if (editorLanguage === 'en') {
            return {
              ...prev,
              title: parsed.title,
              intro: parsed.intro,
              guidelines: parsed.guidelines,
              caseStudy: parsed.caseStudy,
              penalties: parsed.penalties
            };
          } else {
            return {
              ...prev,
              bengali: {
                ...prev.bengali || {},
                title: parsed.title,
                intro: parsed.intro,
                guidelines: parsed.guidelines,
                caseStudy: parsed.caseStudy,
                penalties: parsed.penalties
              }
            };
          }
        });
        alert(`Tone successfully polished for the ${editorLanguage === 'en' ? 'English' : 'Bengali'} version!`);
      }
    } catch (error: any) {
      console.error("Error polishing tone:", error);
      alert(`Tone polishing failed: ${error.message || "Unknown error"}`);
    } finally {
      setIsPolishing(false);
    }
  };

  // --- Workflow Action: Save Post (Draft or Published) ---
  const handleSavePost = (updatedPost: any) => {
    setCustomBlogPosts(prev => {
      const exists = prev.some(p => p.id === updatedPost.id);
      if (exists) {
        return prev.map(p => p.id === updatedPost.id ? updatedPost : p);
      } else {
        return [updatedPost, ...prev];
      }
    });
    setActivePreview(updatedPost);
    alert(`Post saved successfully as ${updatedPost.status}!`);
  };

  // --- Workflow Action: Submit for Review ---
  const handleSubmitForReview = () => {
    if (!activePreview) return;
    const updated = {
      ...activePreview,
      status: "Pending Review"
    };
    handleSavePost(updated);
  };

  // --- Workflow Action: Review Approve & Publish ---
  const handleApprovePublish = () => {
    if (!activePreview) return;
    const updated = {
      ...activePreview,
      status: "Published",
      feedback: reviewComment.trim() ? `Approved: ${reviewComment}` : ""
    };
    setReviewComment("");
    handleSavePost(updated);
  };

  // --- Workflow Action: Review Request Changes ---
  const handleRequestChanges = () => {
    if (!activePreview) return;
    if (!reviewComment.trim()) {
      alert("Please provide feedback comments explaining the changes needed.");
      return;
    }
    const updated = {
      ...activePreview,
      status: "Changes Requested",
      feedback: reviewComment
    };
    setReviewComment("");
    handleSavePost(updated);
  };

  // --- Action: Delete Post ---
  const handleDeletePost = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this custom post?")) {
      setCustomBlogPosts(prev => prev.filter(p => p.id !== id));
      if (activePreview?.id === id) {
        setActivePreview(null);
      }
    }
  };

  // --- Action: Copy JSON Export ---
  const handleCopyCode = () => {
    if (!activePreview) return;
    
    // Format matching static raw structure
    const exportData = {
      id: activePreview.id,
      title: activePreview.title,
      category: activePreview.category,
      img: activePreview.img || "",
      customImages: activePreview.customImages || (activePreview.img ? [activePreview.img] : []),
      caseStudyImage: activePreview.caseStudyImage || "",
      infographic: activePreview.infographic || "",
      intro: activePreview.intro,
      guidelines: activePreview.guidelines,
      deadlines: activePreview.deadlines,
      rates: activePreview.rates,
      documents: activePreview.documents,
      process: activePreview.process,
      caseStudy: activePreview.caseStudy,
      penalties: activePreview.penalties,
      bengali: activePreview.bengali,
      tags: activePreview.tags,
      metaDescription: activePreview.metaDescription,
      seoKeywords: activePreview.seoKeywords
    };

    navigator.clipboard.writeText(JSON.stringify(exportData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToDatabase = async () => {
    if (!activePreview) return;
    
    if (!window.confirm(`Are you sure you want to write this post directly to the database?`)) {
      return;
    }

    setIsSavingToDb(true);
    try {
      const postData = {
        id: activePreview.id,
        title: activePreview.title,
        category: activePreview.category,
        img: activePreview.img || "",
        customImages: activePreview.customImages || (activePreview.img ? [activePreview.img] : []),
        caseStudyImage: activePreview.caseStudyImage || "",
        infographic: activePreview.infographic || "",
        intro: activePreview.intro,
        guidelines: activePreview.guidelines,
        deadlines: activePreview.deadlines,
        rates: activePreview.rates,
        documents: activePreview.documents,
        process: activePreview.process,
        caseStudy: activePreview.caseStudy,
        penalties: activePreview.penalties,
        bengali: activePreview.bengali,
        tags: activePreview.tags || ["Bangladesh Law", activePreview.category.split(' ')[0], "Compliance"],
        metaDescription: activePreview.metaDescription,
        seoKeywords: activePreview.seoKeywords,
        status: activePreview.status || "Published"
      };

      const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      
      if (isLocalDev) {
        const adminId = sessionStorage.getItem('admin_user_id') || "";
        const adminPass = sessionStorage.getItem('admin_password') || "";

        const response = await fetch("/api/admin/save-post", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-id": adminId,
            "x-admin-pass": adminPass
          },
          body: JSON.stringify({ post: postData })
        });

        const resData = await response.json();
        if (response.ok && resData.success) {
          alert("Success: " + resData.message);
        } else {
          throw new Error(resData.error || "Failed to save post");
        }
      } else {
        // Production: save to Firestore quickBlogPosts
        const { doc, setDoc } = await import("firebase/firestore");
        const { db } = await import("../firebase");
        
        await setDoc(doc(db, "quickBlogPosts", String(postData.id)), postData);
        
        // Update local state if the list includes this post
        setCustomBlogPosts(prev => {
          const index = prev.findIndex(p => p.id === postData.id);
          if (index !== -1) {
            const updated = [...prev];
            updated[index] = postData;
            return updated;
          } else {
            return [postData, ...prev];
          }
        });
        
        alert("Post successfully saved/updated in Firestore database!");
      }
    } catch (err: any) {
      console.error(err);
      alert("Error saving to database: " + err.message);
    } finally {
      setIsSavingToDb(false);
    }
  };

  // --- Quick Post Handler ---
  const handleQuickPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qpTitle.trim() || !qpDetails.trim() || !qpTitleBn.trim() || !qpDetailsBn.trim()) return;

    setIsQuickPosting(true);
    setQpError("");
    setQpSuccess(false);

    const images = qpImages.map(u => u.trim()).filter(Boolean);
    const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

    const firstParagraph = qpDetails.trim().split('\n\n')[0] || "";
    const introText = firstParagraph.length > 200 ? firstParagraph.slice(0, 197) + "..." : firstParagraph;

    const firstParagraphBn = qpDetailsBn.trim().split('\n\n')[0] || "";
    const introTextBn = firstParagraphBn.length > 200 ? firstParagraphBn.slice(0, 197) + "..." : firstParagraphBn;

    const newPost = {
      id: Date.now(),
      title: qpTitle.trim(),
      category: qpCategory,
      author: qpAuthor.trim() || "E-Lawyers Editorial Board",
      customImages: images,
      img: images[0] || "",
      intro: introText,
      content: qpDetails.trim(),
      layoutType: "freeform",
      guidelines: "",
      deadlines: "",
      rates: "",
      documents: "",
      process: [],
      caseStudy: "",
      penalties: "",
      caseStudyImage: "",
      infographic: "",
      tags: ["Bangladesh Law", qpCategory.split(" ")[0], "Compliance"],
      metaDescription: qpDetails.trim().slice(0, 150),
      seoKeywords: [],
      status: "Published",
      feedback: "",
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: `${Math.max(1, Math.ceil(qpDetails.split(' ').length / 200))} min read`,
      bengali: {
        title: qpTitleBn.trim(),
        intro: introTextBn,
        content: qpDetailsBn.trim(),
        guidelines: "",
        deadlines: "",
        rates: "",
        documents: "",
        process: [],
        caseStudy: "",
        penalties: ""
      }
    };

    try {
      if (isLocalDev) {
        // Local dev: save to data.ts via Express API
        const adminId = sessionStorage.getItem('admin_user_id') || "";
        const adminPass = sessionStorage.getItem('admin_password') || "";

        const response = await fetch("/api/admin/save-post", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-id": adminId,
            "x-admin-pass": adminPass
          },
          body: JSON.stringify({ post: newPost })
        });
        let resData: any = {};
        try { resData = await response.json(); } catch { /* ignore HTML error pages */ }
        if (!response.ok && !resData.success) {
          console.warn("Local API save failed, falling back to localStorage only.");
        }
      } else {
        // Production: save to Firestore
        const { collection, addDoc } = await import("firebase/firestore");
        const { db } = await import("../firebase");
        await addDoc(collection(db, "quickBlogPosts"), newPost);
      }

      // Always update local state + localStorage for immediate display
      setCustomBlogPosts(prev => [{ ...newPost }, ...prev]);
      setQpSuccess(true);
      setQpTitle("");
      setQpTitleBn("");
      setQpDetails("");
      setQpDetailsBn("");
      setQpImages(["", "", "", ""]);
      setQpAuthor("E-Lawyers Editorial Board");
      setTimeout(() => setQpSuccess(false), 5000);

    } catch (err: any) {
      console.error(err);
      setQpError(err.message || "An error occurred while publishing.");
    } finally {
      setIsQuickPosting(false);
    }
  };

  // --- Stats counters ---
  const stats = {
    draft: customBlogPosts.filter(p => p.status === 'Draft').length,
    pending: customBlogPosts.filter(p => p.status === 'Pending Review').length,
    published: customBlogPosts.filter(p => p.status === 'Published').length,
    changes: customBlogPosts.filter(p => p.status === 'Changes Requested').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      
      {/* Editorial Panel Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <button 
            onClick={() => navigate('/')}
            className="mb-4 text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 transition-all bg-blue-50 dark:bg-blue-950/40 px-3 py-1.5 rounded-lg border border-blue-100/30"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Blog Homepage
          </button>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <Layers className="h-8 w-8 text-blue-600" />
            E-Lawyers Editorial &amp; Review Panel
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            AI-powered content management workspace for publishing certified Bangladeshi legal guides.
          </p>
        </div>
        
        {/* Editorial Stats Card */}
        <div className="flex gap-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/80 p-3 rounded-2xl">
          <div className="flex-1 text-center px-2 py-1 rounded-xl">
            <div className="text-2xl font-black text-slate-700 dark:text-slate-300 leading-tight">{stats.draft}</div>
            <div className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider mt-0.5">Drafts</div>
          </div>
          <div className="flex-1 text-center px-2 py-1 rounded-xl border-l border-slate-200 dark:border-slate-700/50">
            <div className="text-2xl font-black text-amber-500 leading-tight">{stats.pending}</div>
            <div className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider mt-0.5">Pending</div>
          </div>
          <div className="flex-1 text-center px-2 py-1 rounded-xl border-l border-slate-200 dark:border-slate-700/50">
            <div className="text-2xl font-black text-red-500 leading-tight">{stats.changes}</div>
            <div className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider mt-0.5">Needs Edit</div>
          </div>
          <div className="flex-1 text-center px-2 py-1 rounded-xl border-l border-slate-200 dark:border-slate-700/50">
            <div className="text-2xl font-black text-green-600 leading-tight">{stats.published}</div>
            <div className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider mt-0.5">Live</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Input Form (Col-5) */}
        <div className="lg:col-span-5 space-y-6">

          {/* Edit Existing Post Select Dropdown */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-blue-600" />
              Edit Existing Post
            </h3>
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Select Post to Edit</label>
              <select 
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold cursor-pointer"
                value={activePreview ? activePreview.id : ""}
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) {
                    setActivePreview(null);
                    return;
                  }
                  const matched = getEditablePostsList().find(p => String(p.id) === val);
                  if (matched) {
                    const deepCopied = JSON.parse(JSON.stringify(matched));
                    setCoverImgLoaded(false);
                    setCaseImgLoaded(false);
                    setActivePreview(deepCopied);
                    setIsEditing(true);
                  }
                }}
              >
                <option value="">-- Select a post to load &amp; edit --</option>
                {getEditablePostsList().map((post) => (
                  <option key={post.id} value={post.id}>
                    {post._displayName || post.title}
                  </option>
                ))}
              </select>
              <p className="text-[9px] text-slate-400 m-0 leading-tight">
                Selecting a static or custom post will load all its bilingual fields into the editor workspace for modifications.
              </p>
            </div>
          </div>
          
          {/* ====== QUICK POST FORM ====== */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 border-2 border-emerald-200 dark:border-emerald-800/60 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-black text-emerald-900 dark:text-emerald-200 mb-1 flex items-center gap-2">
              <Send className="h-4.5 w-4.5 text-emerald-600" />
              Quick Publish Post
            </h3>
            <p className="text-[10px] text-emerald-700/70 dark:text-emerald-400/70 mb-5">
              Fill in the details below and publish instantly — no AI needed.
            </p>

            {/* Success Toast */}
            {qpSuccess && (
              <div className="mb-4 flex items-center gap-2 bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg animate-in slide-in-from-top-2 duration-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Post published successfully! It is now live on the blog.
              </div>
            )}
            {/* Error Toast */}
            {qpError && (
              <div className="mb-4 flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {qpError}
              </div>
            )}

            <form onSubmit={handleQuickPost} className="space-y-4">

              {/* Title (English & Bengali) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Blog Title (English) *</label>
                  <input
                    type="text"
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-bold transition-all"
                    placeholder="e.g. How to Register a Private Limited Company in Bangladesh"
                    value={qpTitle}
                    onChange={e => setQpTitle(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Blog Title (Bengali) *</label>
                  <input
                    type="text"
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-bold transition-all"
                    placeholder="যেমন: বাংলাদেশে প্রাইভেট লিমিটেড কোম্পানি নিবন্ধন করার নিয়ম"
                    value={qpTitleBn}
                    onChange={e => setQpTitleBn(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Category + Author */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Category</label>
                  <select
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-bold transition-all cursor-pointer"
                    value={qpCategory}
                    onChange={e => setQpCategory(e.target.value)}
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Author</label>
                  <input
                    type="text"
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs font-bold transition-all"
                    placeholder="E-Lawyers Editorial Board"
                    value={qpAuthor}
                    onChange={e => setQpAuthor(e.target.value)}
                  />
                </div>
              </div>

              {/* 4 Image URL Inputs with Previews */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2 ml-1">
                  <ImageIcon className="inline h-3 w-3 mr-1" />Image URLs (up to 4)
                </label>
                <div className="space-y-2">
                  {qpImages.map((url, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">{idx + 1}</span>
                        <input
                          type="url"
                          className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl pl-6 pr-3 py-2.5 focus:ring-2 focus:ring-emerald-500 outline-none text-xs transition-all"
                          placeholder={`Image ${idx + 1} URL (https://...)`}
                          value={url}
                          onChange={e => {
                            const updated = [...qpImages];
                            updated[idx] = e.target.value;
                            setQpImages(updated);
                          }}
                        />
                      </div>
                      {url.trim() && (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-emerald-300 dark:border-emerald-700 shrink-0 bg-slate-100 dark:bg-slate-800">
                          <img
                            src={url}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover"
                            onError={e => { (e.target as HTMLImageElement).src = ''; }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-[9px] text-emerald-600/60 dark:text-emerald-500/60 mt-1.5 ml-1">Paste direct image links (Imgur, Unsplash, etc.). First image becomes the cover.</p>
              </div>

              {/* Blog Details (English & Bengali) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Blog Details / Content (English) *</label>
                  <textarea
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs transition-all resize-none leading-relaxed"
                    rows={10}
                    placeholder="Write the full blog post content in English here. This will be published as the main body of the article..."
                    value={qpDetails}
                    onChange={e => setQpDetails(e.target.value)}
                    required
                  />
                  <p className="text-[9px] text-emerald-600/60 dark:text-emerald-500/60 mt-1 ml-1">{qpDetails.split(' ').filter(Boolean).length} words · ~{Math.max(1, Math.ceil(qpDetails.split(' ').filter(Boolean).length / 200))} min read</p>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5 ml-1">Blog Details / Content (Bengali) *</label>
                  <textarea
                    className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none text-xs transition-all resize-none leading-relaxed"
                    rows={10}
                    placeholder="ব্লগের সম্পূর্ণ মূল বিবরণটি বাংলায় এখানে লিখুন..."
                    value={qpDetailsBn}
                    onChange={e => setQpDetailsBn(e.target.value)}
                    required
                  />
                  <p className="text-[9px] text-emerald-600/60 dark:text-emerald-500/60 mt-1 ml-1">{qpDetailsBn.split(' ').filter(Boolean).length} words</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isQuickPosting || !qpTitle.trim() || !qpDetails.trim() || !qpTitleBn.trim() || !qpDetailsBn.trim()}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 dark:disabled:bg-emerald-900/40 text-white rounded-xl py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-500/20 disabled:shadow-none disabled:cursor-not-allowed"
              >
                {isQuickPosting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Publishing...</>
                ) : (
                  <><Send className="h-4 w-4" /> Publish Post Now</>
                )}
              </button>
            </form>
          </div>
          {/* ====== END QUICK POST FORM ====== */}

          {/* Post Generation Form */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-blue-600" />
              Write New AI Guide
            </h3>
            
            <form onSubmit={handleGeneratePost} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Category</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">AI Model Grade</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                  >
                    <option value="gemini-2.5-flash">Standard (Flash)</option>
                    <option value="gemini-2.5-pro">Premium (Pro)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Author Name</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all"
                  placeholder="E-Lawyers Editorial Board"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Topic / Circular Context</label>
                <textarea 
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all h-28 resize-none"
                  placeholder="e.g. VAT deduction slab changes for IT service firms under the VAT Act 2012, specifying compliance forms and late registration fines."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating || !topic.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer shadow-md"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Drafting Guide...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Draft Post (Free Tier)
                  </>
                )}
              </button>
              <p className="text-[9px] text-slate-400 text-center m-0 italic">
                Generating using {selectedModel === 'gemini-2.5-flash' ? 'gemini-2.5-flash (Standard/Free)' : 'gemini-2.5-pro (Premium/Pro)'}.
              </p>
            </form>
          </div>

          {/* Write New Custom Guide */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-blue-600" />
              Write New Custom Guide
            </h3>
            
            <form onSubmit={handleCreateCustomPost} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Category</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all cursor-pointer font-bold"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                  >
                    {categoriesList.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Author Name</label>
                  <input 
                    type="text"
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                    placeholder="E-Lawyers Editorial Board"
                    value={customAuthor}
                    onChange={(e) => setCustomAuthor(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Post Title</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                  placeholder="e.g. Overview of Bangladeshi Contract Law 2026"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={!customTitle.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer shadow-md"
              >
                <FileCheck className="h-4 w-4" />
                Create Custom Post
              </button>
            </form>
          </div>

          {/* Database / Saved Custom Posts */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-blue-600" />
              Editorial Database
            </h3>
            
            {customBlogPosts.length > 0 ? (
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {customBlogPosts.map((post) => {
                  let badgeColor = "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
                  if (post.status === 'Pending Review') badgeColor = "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";
                  if (post.status === 'Published') badgeColor = "bg-green-50 text-green-600 dark:bg-green-950/20 dark:text-green-400";
                  if (post.status === 'Changes Requested') badgeColor = "bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400";

                  return (
                    <div 
                      key={post.id}
                      onClick={() => {
                        const deepCopied = JSON.parse(JSON.stringify(post));
                        setCoverImgLoaded(false);
                        setCaseImgLoaded(false);
                        setActivePreview(deepCopied);
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center group ${activePreview?.id === post.id ? 'border-blue-500 bg-blue-50/10 dark:bg-blue-900/10' : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {post.title}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider truncate max-w-[150px]">
                            {post.category.split(' ')[0]}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold ${badgeColor}`}>
                            {post.status}
                          </span>
                        </div>
                      </div>

                      <button 
                        onClick={(e) => handleDeletePost(post.id, e)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition-colors ml-2 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete Post"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <FileText className="h-8 w-8 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
                <p className="text-xs text-slate-400 m-0">No drafts in local database yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Active Post Preview / Assets Manager / Workflow Actions (Col-7) */}
        <div className="lg:col-span-7">
          {activePreview ? (
            <div className="space-y-6">
              
              {/* Approval status banner */}
              <div className={`p-4 rounded-3xl border flex items-center justify-between shadow-sm ${
                activePreview.status === 'Published' 
                  ? 'bg-green-50/80 border-green-200 dark:bg-green-950/10 dark:border-green-900/30 text-green-800 dark:text-green-300'
                  : activePreview.status === 'Pending Review'
                    ? 'bg-amber-50/80 border-amber-200 dark:bg-amber-950/10 dark:border-amber-900/30 text-amber-800 dark:text-amber-300'
                    : activePreview.status === 'Changes Requested'
                      ? 'bg-red-50/80 border-red-200 dark:bg-red-950/10 dark:border-red-900/30 text-red-800 dark:text-red-300'
                      : 'bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}>
                <div className="flex items-center gap-3">
                  {activePreview.status === 'Published' ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : activePreview.status === 'Pending Review' ? (
                    <Loader2 className="h-5 w-5 text-amber-500 animate-spin" />
                  ) : activePreview.status === 'Changes Requested' ? (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  ) : (
                    <FileText className="h-5 w-5 text-slate-400" />
                  )}
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider">
                      Status: {activePreview.status}
                    </div>
                    <p className="text-[10px] m-0 opacity-80 leading-tight">
                      {activePreview.status === 'Published' && "Live in E-Lawyers public feed."}
                      {activePreview.status === 'Pending Review' && "Awaiting supervisor approval."}
                      {activePreview.status === 'Changes Requested' && "Reviewer requested modifications."}
                      {activePreview.status === 'Draft' && "Draft mode. Generate image assets and preview guide."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveToDatabase}
                    disabled={isSavingToDb}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold tracking-wider hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSavingToDb ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <FileCheck className="h-3.5 w-3.5" />
                    )}
                    {isSavingToDb ? "Saving..." : "Save to data.ts"}
                  </button>
                  <button 
                    onClick={() => setShowExportModal(true)}
                    className="px-3 py-1.5 bg-slate-800 dark:bg-white text-white dark:text-slate-900 rounded-lg text-[10px] font-bold tracking-wider hover:opacity-90 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="h-3 w-3" /> Export JSON
                  </button>
                </div>
              </div>

              {/* Changes requested feedback note */}
              {activePreview.status === 'Changes Requested' && activePreview.feedback && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-r-2xl">
                  <div className="flex gap-2 items-start">
                    <MessageSquare className="h-4.5 w-4.5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-black uppercase">Reviewer Comments:</div>
                      <p className="text-xs m-0 mt-1 italic font-medium leading-relaxed">"{activePreview.feedback}"</p>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Image Assets Manager */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <ImageIcon className="h-4.5 w-4.5 text-blue-600" />
                  <h3 className="text-base font-black text-slate-900 dark:text-white m-0">
                    AI Image Assets
                  </h3>
                  <span className="ml-auto text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 px-2 py-0.5 rounded-full">Free via Pollinations AI</span>
                </div>
                <p className="text-[10px] text-slate-400 mb-4 leading-relaxed">AI-generated images load directly in the browser — no API key required.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Cover image generator */}
                  <div className="border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Cover Banner</span>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden mb-0 border border-slate-200/50 bg-slate-50 dark:bg-slate-800/50 relative">
                        {isGeneratingCoverImg && !coverImgLoaded ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800/80">
                            <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                            <span className="text-[10px] text-slate-400 font-bold">Generating image...</span>
                          </div>
                        ) : activePreview.img ? (
                          <img
                            src={activePreview.img}
                            alt="Cover Banner"
                            className="w-full h-full object-cover"
                            onLoad={() => { setCoverImgLoaded(true); setIsGeneratingCoverImg(false); }}
                            onError={() => {
                              setIsGeneratingCoverImg(false);
                              setCoverImgLoaded(false);
                              setActivePreview((prev: any) => ({ ...prev, img: '' }));
                            }}
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                            <ImageIcon className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                            <span className="text-[9px] text-slate-300 dark:text-slate-600">No image yet</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <button
                        onClick={() => handleGenerateImage('cover')}
                        disabled={isGeneratingCoverImg}
                        className="w-full bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-950/20 text-slate-700 dark:text-white rounded-xl py-2.5 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200/50 hover:border-blue-200/50 hover:text-blue-700 disabled:opacity-50"
                      >
                        {isGeneratingCoverImg ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                        {activePreview.img ? "Regenerate Cover" : "Generate Cover"}
                      </button>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Upload to Cloudflare R2</label>
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer transition-all">
                            {isUploading['cover'] ? (
                              <Loader2 className="h-3.5 w-3.5 text-blue-500 animate-spin" />
                            ) : (
                              <Upload className="h-3.5 w-3.5 text-slate-400" />
                            )}
                            <span className="text-xs font-bold text-slate-650 dark:text-slate-350">
                              {isUploading['cover'] ? "Uploading..." : "Choose Local Image"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, 'cover')}
                              disabled={isUploading['cover']}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Or Paste Image URL</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            className="flex-1 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-medium"
                            placeholder="https://example.com/image.jpg"
                            value={coverUrlInput}
                            onChange={(e) => setCoverUrlInput(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveImageUrl('cover', coverUrlInput)}
                            className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Case study image generator */}
                  <div className="border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Case Study Illustration</span>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden mb-0 border border-slate-200/50 bg-slate-50 dark:bg-slate-800/50 relative">
                        {isGeneratingCaseImg && !caseImgLoaded ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800/80">
                            <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                            <span className="text-[10px] text-slate-400 font-bold">Generating image...</span>
                          </div>
                        ) : activePreview.caseStudyImage ? (
                          <img
                            src={activePreview.caseStudyImage}
                            alt="Case Study Illustration"
                            className="w-full h-full object-cover"
                            onLoad={() => { setCaseImgLoaded(true); setIsGeneratingCaseImg(false); }}
                            onError={() => {
                              setIsGeneratingCaseImg(false);
                              setCaseImgLoaded(false);
                              setActivePreview((prev: any) => ({ ...prev, caseStudyImage: '' }));
                            }}
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                            <ImageIcon className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                            <span className="text-[9px] text-slate-300 dark:text-slate-600">No image yet</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <button
                        onClick={() => handleGenerateImage('caseStudy')}
                        disabled={isGeneratingCaseImg}
                        className="w-full bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-950/20 text-slate-700 dark:text-white rounded-xl py-2.5 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200/50 hover:border-blue-200/50 hover:text-blue-700 disabled:opacity-50"
                      >
                        {isGeneratingCaseImg ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                        {activePreview.caseStudyImage ? "Regenerate Case Study" : "Generate Case Study"}
                      </button>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Upload to Cloudflare R2</label>
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer transition-all">
                            {isUploading['caseStudy'] ? (
                              <Loader2 className="h-3.5 w-3.5 text-blue-500 animate-spin" />
                            ) : (
                              <Upload className="h-3.5 w-3.5 text-slate-400" />
                            )}
                            <span className="text-xs font-bold text-slate-655 dark:text-slate-345">
                              {isUploading['caseStudy'] ? "Uploading..." : "Choose Local Image"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, 'caseStudy')}
                              disabled={isUploading['caseStudy']}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Or Paste Image URL</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            className="flex-1 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-medium"
                            placeholder="https://example.com/image.jpg"
                            value={caseStudyUrlInput}
                            onChange={(e) => setCaseStudyUrlInput(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveImageUrl('caseStudy', caseStudyUrlInput)}
                            className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Inside-Post Image (Infographic) */}
                  <div className="border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">Inside-Post Image</span>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden mb-0 border border-slate-200/50 bg-slate-50 dark:bg-slate-800/50 relative">
                        {activePreview.infographic ? (
                          <img
                            src={activePreview.infographic}
                            alt="Inside-Post Image"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                            <ImageIcon className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                            <span className="text-[9px] text-slate-300 dark:text-slate-600">No image yet</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-2 cursor-not-allowed border border-dashed border-slate-200 dark:border-slate-700">
                        Manual Assignment Only
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Upload to Cloudflare R2</label>
                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer transition-all">
                            {isUploading['infographic'] ? (
                              <Loader2 className="h-3.5 w-3.5 text-blue-500 animate-spin" />
                            ) : (
                              <Upload className="h-3.5 w-3.5 text-slate-400" />
                            )}
                            <span className="text-xs font-bold text-slate-655 dark:text-slate-345">
                              {isUploading['infographic'] ? "Uploading..." : "Choose Local Image"}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, 'infographic')}
                              disabled={isUploading['infographic']}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                        <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400">Or Paste Image URL</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            className="flex-1 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-medium"
                            placeholder="https://example.com/image.jpg"
                            value={infographicUrlInput}
                            onChange={(e) => setInfographicUrlInput(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveImageUrl('infographic', infographicUrlInput)}
                            className="px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive preview / edit box */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4.5 w-4.5 text-blue-600" />
                    <h3 className="text-base font-black text-slate-900 dark:text-white m-0">
                      {(activePreview.status === 'Draft' || activePreview.status === 'Changes Requested') && isEditing
                        ? "Bilingual Inline Editor"
                        : "Editorial Live Preview"}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {/* Toggle Edit/Preview */}
                    {(activePreview.status === 'Draft' || activePreview.status === 'Changes Requested') && (
                      <button
                        type="button"
                        onClick={() => setIsEditing(!isEditing)}
                        className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-[10px] font-bold tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                      >
                        {isEditing ? "Show Preview" : "Show Editor"}
                      </button>
                    )}

                    {/* Load complete detail view */}
                    <button 
                      onClick={() => {
                        setSelectedPost(activePreview);
                        navigate(`/${encodeURIComponent(activePreview.title)}`);
                      }}
                      className="text-xs font-black text-blue-600 hover:underline cursor-pointer flex items-center gap-1 uppercase tracking-wider"
                    >
                      Launch Post View <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {(activePreview.status === 'Draft' || activePreview.status === 'Changes Requested') && isEditing ? (
                  <div className="space-y-6">
                    {/* AI Helper Bar */}
                    <div className="flex flex-wrap items-center gap-2.5 p-3 bg-blue-50/30 dark:bg-blue-950/10 rounded-2xl border border-blue-100/20 dark:border-blue-900/20">
                      <span className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 flex items-center gap-1 w-full mb-1">
                        <Sparkles className="h-3.5 w-3.5" /> Free AI Assistance Tools
                      </span>
                      <button
                        type="button"
                        onClick={handleAiAutoTagSeo}
                        disabled={isProcessingSeo}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-bold transition-all disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                      >
                        {isProcessingSeo ? (
                          <>
                            <Loader2 className="h-3 w-3 animate-spin" /> Auto-Tagging...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3" /> Auto-Tag & SEO Meta
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleAiPolishTone}
                        disabled={isPolishing}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-white rounded-xl text-[10px] font-bold transition-all disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                      >
                        {isPolishing ? (
                          <>
                            <Loader2 className="h-3 w-3 animate-spin" /> Polishing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3" /> Polish Tone
                          </>
                        )}
                      </button>
                    </div>

                    {/* Language Tabs */}
                    <div className="flex border-b border-slate-100 dark:border-slate-800 pb-2 gap-4">
                      <button 
                        type="button"
                        onClick={() => setEditorLanguage("en")}
                        className={`pb-2 text-xs font-black uppercase tracking-wider transition-all border-b-2 ${editorLanguage === 'en' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                      >
                        Edit English
                      </button>
                      <button 
                        type="button"
                        onClick={() => setEditorLanguage("bn")}
                        className={`pb-2 text-xs font-black uppercase tracking-wider transition-all border-b-2 ${editorLanguage === 'bn' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                      >
                        Edit Bengali
                      </button>
                    </div>

                    {/* Form Fields */}
                    {editorLanguage === 'en' ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Title</label>
                          <input 
                            type="text"
                            className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                            value={activePreview.title || ""}
                            onChange={(e) => handleFieldChange("title", e.target.value, "en")}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Tags (Comma-separated)</label>
                            <input 
                              type="text"
                              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                              value={activePreview.tags ? activePreview.tags.join(", ") : ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                setActivePreview((prev: any) => ({
                                  ...prev,
                                  tags: val.split(",").map(t => t.trim()).filter(Boolean)
                                }));
                              }}
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">SEO Keywords (Comma-separated)</label>
                            <input 
                              type="text"
                              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                              value={activePreview.seoKeywords ? activePreview.seoKeywords.join(", ") : ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                setActivePreview((prev: any) => ({
                                  ...prev,
                                  seoKeywords: val.split(",").map(t => t.trim()).filter(Boolean)
                                }));
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5 ml-1">
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">SEO Meta Description</label>
                            <span className={`text-[9px] font-bold tabular-nums ${(activePreview.metaDescription || '').length > 155 ? 'text-red-500' : (activePreview.metaDescription || '').length > 130 ? 'text-amber-500' : 'text-slate-400'}`}>
                              {(activePreview.metaDescription || '').length}/160
                            </span>
                          </div>
                          <textarea 
                            className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all h-16 resize-none font-medium"
                            value={activePreview.metaDescription || ""}
                            onChange={(e) => setActivePreview((prev: any) => ({ ...prev, metaDescription: e.target.value }))}
                            placeholder="Enter a concise description for search engines (max 160 chars)..."
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Introduction</label>
                          <RichTextEditor 
                            value={activePreview.intro || ""}
                            onChange={(val) => handleFieldChange("intro", val, "en")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Legal Guidelines</label>
                          <RichTextEditor 
                            value={activePreview.guidelines || ""}
                            onChange={(val) => handleFieldChange("guidelines", val, "en")}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Important Deadlines</label>
                            <RichTextEditor 
                              value={activePreview.deadlines || ""}
                              onChange={(val) => handleFieldChange("deadlines", val, "en")}
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Rates &amp; Metrics</label>
                            <RichTextEditor 
                              value={activePreview.rates || ""}
                              onChange={(val) => handleFieldChange("rates", val, "en")}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Required Documents</label>
                          <RichTextEditor 
                            value={activePreview.documents || ""}
                            onChange={(val) => handleFieldChange("documents", val, "en")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Case Study</label>
                          <RichTextEditor 
                            value={activePreview.caseStudy || ""}
                            onChange={(val) => handleFieldChange("caseStudy", val, "en")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Penalties</label>
                          <RichTextEditor 
                            value={activePreview.penalties || ""}
                            onChange={(val) => handleFieldChange("penalties", val, "en")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2 ml-1">Process Steps</label>
                          <div className="space-y-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                            {(activePreview.process || []).map((step: string, idx: number) => (
                              <div key={idx} className="flex gap-2 items-start">
                                <span className="text-[10px] font-black text-slate-400 mt-3 flex-shrink-0 w-12 text-right">Step {idx + 1}:</span>
                                <div className="flex-1">
                                  <RichTextEditor 
                                    value={step}
                                    onChange={(val) => handleStepChange(idx, val, "en")}
                                  />
                                </div>
                                <button 
                                  type="button"
                                  onClick={() => handleDeleteStep(idx, "en")}
                                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition-colors mt-2"
                                  title="Delete Step"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleAddStep("en")}
                              className="mt-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer w-full"
                            >
                              + Add Step
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Title</label>
                          <input 
                            type="text"
                            className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all font-bold"
                            value={activePreview.bengali?.title || ""}
                            onChange={(e) => handleFieldChange("title", e.target.value, "bn")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Introduction</label>
                          <RichTextEditor 
                            value={activePreview.bengali?.intro || ""}
                            onChange={(val) => handleFieldChange("intro", val, "bn")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Legal Guidelines</label>
                          <RichTextEditor 
                            value={activePreview.bengali?.guidelines || ""}
                            onChange={(val) => handleFieldChange("guidelines", val, "bn")}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Important Deadlines</label>
                            <RichTextEditor 
                              value={activePreview.bengali?.deadlines || ""}
                              onChange={(val) => handleFieldChange("deadlines", val, "bn")}
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Rates &amp; Metrics</label>
                            <RichTextEditor 
                              value={activePreview.bengali?.rates || ""}
                              onChange={(val) => handleFieldChange("rates", val, "bn")}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Required Documents</label>
                          <RichTextEditor 
                            value={activePreview.bengali?.documents || ""}
                            onChange={(val) => handleFieldChange("documents", val, "bn")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Case Study</label>
                          <RichTextEditor 
                            value={activePreview.bengali?.caseStudy || ""}
                            onChange={(val) => handleFieldChange("caseStudy", val, "bn")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Bengali Penalties</label>
                          <RichTextEditor 
                            value={activePreview.bengali?.penalties || ""}
                            onChange={(val) => handleFieldChange("penalties", val, "bn")}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2 ml-1">Bengali Process Steps</label>
                          <div className="space-y-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                            {(activePreview.bengali?.process || []).map((step: string, idx: number) => (
                              <div key={idx} className="flex gap-2 items-start">
                                <span className="text-[10px] font-black text-slate-400 mt-3 flex-shrink-0 w-12 text-right">Step {idx + 1}:</span>
                                <div className="flex-1">
                                  <RichTextEditor 
                                    value={step}
                                    onChange={(val) => handleStepChange(idx, val, "bn")}
                                  />
                                </div>
                                <button 
                                  type="button"
                                  onClick={() => handleDeleteStep(idx, "bn")}
                                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition-colors mt-2"
                                  title="Delete Step"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => handleAddStep("bn")}
                              className="mt-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer w-full"
                            >
                              + Add Step
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4 text-slate-800 dark:text-slate-200">
                    <div>
                      <h4 className="text-lg font-black text-slate-900 dark:text-white m-0 line-clamp-2">{activePreview.title}</h4>
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1 block">{activePreview.category}</span>
                    </div>
                    
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-xs space-y-3 leading-relaxed">
                      <div>
                        <strong>Intro: </strong>
                        <span className="text-slate-600 dark:text-slate-400 italic">"{activePreview.intro}"</span>
                      </div>
                      <div>
                        <strong>Guidelines: </strong>
                        <span className="text-slate-600 dark:text-slate-400">{activePreview.guidelines}</span>
                      </div>
                      <div>
                        <strong>Important Deadlines: </strong>
                        <span className="text-slate-600 dark:text-slate-400">{activePreview.deadlines}</span>
                      </div>
                      <div>
                        <strong>Rates &amp; metrics: </strong>
                        <span className="text-slate-600 dark:text-slate-400">{activePreview.rates}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Review & Workflow Actions Box */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
                <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Layers className="h-4.5 w-4.5 text-blue-600" />
                  Editorial Action Panel
                </h3>

                {/* Workflow options conditional on status */}
                {activePreview.status === 'Draft' || activePreview.status === 'Changes Requested' ? (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleSavePost({ ...activePreview, status: "Draft" })}
                      className="flex-1 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer text-center"
                    >
                      Save Draft
                    </button>
                    <button
                      onClick={handleSubmitForReview}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
                    >
                      <Send className="h-4 w-4" />
                      Submit for Review
                    </button>
                  </div>
                ) : activePreview.status === 'Pending Review' ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Supervisor Review Feedback</label>
                      <textarea 
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-xs transition-all h-20 resize-none"
                        placeholder="Add review notes here before accepting or requesting changes..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleRequestChanges}
                        className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 border border-red-200/50"
                      >
                        Request Changes
                      </button>
                      <button
                        onClick={handleApprovePublish}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl py-3 text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-green-500/10"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Approve &amp; Publish
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-center bg-green-500/5 p-4 border border-green-500/20 rounded-2xl">
                    <div className="flex items-center gap-2 text-green-600 text-xs font-bold">
                      <CheckCircle2 className="h-5 w-5" />
                      Post is Published &amp; Live.
                    </div>
                    <button
                      onClick={() => handleSavePost({ ...activePreview, status: "Draft" })}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Revert to Draft
                    </button>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 h-full flex flex-col justify-center items-center">
              <Sparkles className="h-16 w-16 text-slate-200 dark:text-slate-800 mb-4 animate-[pulse_4s_ease-in-out_infinite]" />
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">No Active Draft</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-0 max-w-xs mx-auto text-xs leading-relaxed">
                Use the generator form on the left or select a post from the database to view, edit, and publish it here.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Code Export Modal */}
      {showExportModal && activePreview && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div 
            onClick={() => setShowExportModal(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Export Blog Post JSON</h3>
                <button 
                  onClick={() => setShowExportModal(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <AlertCircle className="h-5 w-5 text-slate-500 rotate-180" />
                </button>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Copy the JSON code below and paste it as a new item inside the `blogDataRaw` array in `src/data.ts` to persist this guide permanently in the project code.
              </p>

              <div className="relative">
                <pre className="bg-slate-900 text-slate-100 rounded-2xl p-4 text-[10px] overflow-auto max-h-[350px] font-mono leading-normal custom-scrollbar">
                  {JSON.stringify({
                    id: activePreview.id,
                    title: activePreview.title,
                    category: activePreview.category,
                    img: activePreview.img || "",
                    customImages: activePreview.customImages || (activePreview.img ? [activePreview.img] : []),
                    caseStudyImage: activePreview.caseStudyImage || "",
                    infographic: activePreview.infographic || "",
                    intro: activePreview.intro,
                    guidelines: activePreview.guidelines,
                    deadlines: activePreview.deadlines,
                    rates: activePreview.rates,
                    documents: activePreview.documents,
                    process: activePreview.process,
                    caseStudy: activePreview.caseStudy,
                    penalties: activePreview.penalties,
                    bengali: activePreview.bengali,
                    tags: activePreview.tags,
                    metaDescription: activePreview.metaDescription,
                    seoKeywords: activePreview.seoKeywords
                  }, null, 2)}
                </pre>
                
                <button
                  onClick={handleCopyCode}
                  className="absolute top-3 right-3 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied!" : "Copy Code"}
                </button>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:opacity-90 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
