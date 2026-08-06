import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, useNavigate } from 'react-router-dom';
import './AcademyLandingPage.css';
import { auth } from '../firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { academyCoursesDetails } from '../data/academyCoursesDetails';

const AcademyCourseDetailPage: React.FC = () => {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const navigate = useNavigate();

  // Load course details
  const course = courseSlug ? academyCoursesDetails[courseSlug] : null;

  // If the course doesn't exist, redirect to /academy page
  useEffect(() => {
    if (!course) {
      navigate('/academy', { replace: true });
    }
  }, [course, navigate]);

  // Authentication states
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Sync auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  // Language state (local to page)
  const [lang, setLang] = useState<'en' | 'bn'>('en');

  // Accordion states
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Widget visibility states
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Checkout form inputs
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [paymentChannel, setPaymentChannel] = useState<'mobile' | 'card'>('mobile');

  // Countdown timer states
  const [hours, setHours] = useState('00');
  const [minutes, setMinutes] = useState('00');
  const [seconds, setSeconds] = useState('00');

  // Toggle module accordion
  const handleToggleModule = (index: number) => {
    setActiveModule(activeModule === index ? null : index);
  };

  // Toggle FAQ accordion
  const handleToggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // 2-Hour Countdown timer
  useEffect(() => {
    if (!course) return;
    const timerKey = `course_${courseSlug}_timer_end`;
    let endTime = localStorage.getItem(timerKey);
    const now = new Date().getTime();

    if (!endTime || parseInt(endTime) < now) {
      const twoHoursInMs = 2 * 60 * 60 * 1000;
      endTime = String(now + twoHoursInMs);
      localStorage.setItem(timerKey, endTime);
    }

    const interval = setInterval(() => {
      const distance = parseInt(endTime!) - new Date().getTime();

      if (distance < 0) {
        clearInterval(interval);
        setHours('00');
        setMinutes('00');
        setSeconds('00');
        return;
      }

      const h = Math.floor(distance / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);

      setHours(h < 10 ? '0' + h : String(h));
      setMinutes(m < 10 ? '0' + m : String(m));
      setSeconds(s < 10 ? '0' + s : String(s));
    }, 1000);

    return () => clearInterval(interval);
  }, [course, courseSlug]);

  // Sticky Bar visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsStickyVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!course) {
    return null;
  }

  const handleEnrollClick = () => {
    const lmsUrl = import.meta.env.VITE_LMS_URL || 'https://academy.elawyersbd.com';
    window.location.href = lmsUrl;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem('lms_enroll_name', checkoutName);
    sessionStorage.setItem('lms_enroll_email', checkoutEmail);
    sessionStorage.setItem('lms_enroll_phone', checkoutPhone);
    setIsCheckoutOpen(false);
    
    const lmsUrl = import.meta.env.VITE_LMS_URL || 'https://academy.elawyersbd.com';
    const destination = `${lmsUrl}/login?tab=register` +
      `&name=${encodeURIComponent(checkoutName)}` +
      `&email=${encodeURIComponent(checkoutEmail)}` +
      `&phone=${encodeURIComponent(checkoutPhone)}`;
    window.open(destination, '_blank');
    
    setCheckoutName('');
    setCheckoutEmail('');
    setCheckoutPhone('');
  };

  return (
    <div className="academy-landing-page-wrapper">
      {/* Floating profile widget (only visible if logged in) */}
      {user && (
        <div className="academy-profile-widget">
          <div className="academy-profile-info">
            <span className="academy-profile-name">{user.displayName || user.email?.split('@')[0] || 'Student'}</span>
            <span className="academy-profile-email">{user.email}</span>
          </div>
          <button 
            onClick={handleSignOut} 
            className="academy-profile-signout"
            title="Sign Out"
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
          </button>
        </div>
      )}

      <Helmet>
        <title>{course.title[lang]} | E-Lawyers Academy</title>
        <meta name="description" content={course.description[lang]} />
        <meta name="keywords" content={`${course.title.en}, ${course.title.bn}, E-Lawyers Academy, E-Lawyers, course, training, Bangladesh`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={`${course.title[lang]} | E-Lawyers Academy`} />
        <meta property="og:description" content={course.description[lang]} />
        <meta property="og:image" content={course.image} />
        <meta property="og:type" content="website" />

        {/* Google Schema Course Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": course.title.en,
            "description": course.description.en,
            "provider": {
              "@type": "Organization",
              "name": "E-Lawyers Academy",
              "sameAs": "https://elawyersbd.com"
            },
            "offers": {
              "@type": "Offer",
              "category": "Paid",
              "price": course.priceNumber,
              "priceCurrency": "BDT"
            },
            "courseCode": `EL-${courseSlug?.toUpperCase()}`,
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": "Online",
              "instructor": [
                {
                  "@type": "Person",
                  "name": "Ekramul Islam Khandaker"
                },
                {
                  "@type": "Person",
                  "name": "Advocate Anamul Haque"
                },
                {
                  "@type": "Person",
                  "name": "Md. Abu Hanif"
                }
              ]
            }
          })}
        </script>

        {/* CSS stylesheets & fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Helmet>

      {/* Local Language Toggle inside Wrapper */}
      <div className="absolute top-28 right-4 sm:right-8 z-20">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/20">
          <i className="fa-solid fa-globe text-white/70 ml-2"></i>
          <button 
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-blue-600 text-white shadow-md' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
          >EN</button>
          <button 
            onClick={() => setLang('bn')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'bn' ? 'bg-blue-600 text-white shadow-md' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
          >BN</button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="tagline">
              <i className="fa-solid fa-graduation-cap"></i> 
              {lang === 'en' ? ' Complete Program' : ' সম্পূর্ণ কোর্স প্রোগ্রাম'}
            </span>
            <h1>{course.title[lang]}</h1>
            <p className="hero-desc">{course.tagline[lang]}</p>
            
            <ul className="hero-checklist">
              <li><i className="fa-solid fa-circle-check"></i> {lang === 'en' ? 'Learn at Your Own Pace' : 'নিজের গতিতে শিখুন'}</li>
              <li><i className="fa-solid fa-circle-check"></i> {lang === 'en' ? 'Complete Bengali Medium' : 'বাংলা ভাষায় সম্পূর্ণ কোর্স'}</li>
              <li><i className="fa-solid fa-circle-check"></i> {lang === 'en' ? 'Practical Vetting & Case Studies' : 'ব্যবহারিক পর্যালোচনা ও কেস স্টাডি'}</li>
              <li><i className="fa-solid fa-circle-check"></i> {lang === 'en' ? 'Certificate of Completion Included' : 'সার্টিফিকেট অফ কমপ্লিশন অন্তর্ভুক্ত'}</li>
            </ul>

            <div className="hero-actions">
              <button onClick={handleEnrollClick} className="btn btn-lg btn-primary btn-glow pulse-btn">
                {lang === 'en' ? 'Enroll in Course ' : 'কোর্সে ভর্তি হোন '}
                <i className="fa-solid fa-arrow-right"></i>
              </button>
              <a href="#curriculum" className="btn btn-lg btn-secondary">
                {lang === 'en' ? 'Explore Curriculum ' : 'সিলেবাস দেখুন '}
                <i className="fa-solid fa-bars-staggered"></i>
              </a>
            </div>
          </div>
          <div className="hero-media">
            <div className="media-wrapper">
              <img src={course.image} alt={course.title.en} className="hero-img" />
              <div className="play-overlay" id="playBtn" onClick={() => setIsVideoOpen(true)}>
                <div className="play-btn-circle">
                  <i className="fa-solid fa-play"></i>
                </div>
                <span className="play-text">{lang === 'en' ? 'Watch Course Preview' : 'কোর্স প্রিভিউ দেখুন'}</span>
              </div>
            </div>
            {/* Trust Badges Under Hero Media */}
            <div className="hero-trust-badges">
              <div className="trust-item"><i className="fa-solid fa-shield-halved"></i> <span>Secure Payment</span></div>
              <div className="trust-item"><i className="fa-solid fa-rotate-left"></i> <span>7-Day Guarantee</span></div>
              <div className="trust-item"><i className="fa-solid fa-infinity"></i> <span>Lifetime Access</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="highlights-strip">
        <div className="container strip-grid">
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-regular fa-clock"></i></div>
            <div className="strip-info">
              <h4>{course.highlights.duration[lang]}</h4>
              <p>{lang === 'en' ? 'Learning Content' : 'লার্নিং কন্টেন্ট'}</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-solid fa-cubes"></i></div>
            <div className="strip-info">
              <h4>{course.highlights.modules[lang]}</h4>
              <p>{lang === 'en' ? 'Curriculum Structure' : 'মডিউল সিলেবাস'}</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-regular fa-file-pdf"></i></div>
            <div className="strip-info">
              <h4>{course.highlights.notes[lang]}</h4>
              <p>{lang === 'en' ? 'Downloadable PDFs' : 'ডাউনলোডযোগ্য রিসোর্স'}</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-solid fa-list-check"></i></div>
            <div className="strip-info">
              <h4>{course.highlights.quizzes[lang]}</h4>
              <p>{lang === 'en' ? 'Verify Skills' : 'দক্ষতা যাচাই'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Countdown Section */}
      <section className="urgency-banner">
        <div className="container urgency-flex">
          <div className="urgency-text">
            <h3><i className="fa-solid fa-fire-flame-curved"></i> {lang === 'en' ? 'Special Limited Time Offer!' : 'সীমিত সময়ের বিশেষ অফার!'}</h3>
            <p>{lang === 'en' ? 'Enroll now and save 40% on standard registration.' : 'এখনই ভর্তি হয়ে স্ট্যান্ডার্ড মূল্যের ওপর ৪০% সঞ্চয় করুন।'}</p>
          </div>
          <div className="countdown-container">
            <div className="timer-box">
              <span className="timer-num">{hours}</span>
              <span className="timer-lbl">Hours</span>
            </div>
            <span className="timer-colon">:</span>
            <div className="timer-box">
              <span className="timer-num">{minutes}</span>
              <span className="timer-lbl">Mins</span>
            </div>
            <span className="timer-colon">:</span>
            <div className="timer-box">
              <span className="timer-num">{seconds}</span>
              <span className="timer-lbl">Secs</span>
            </div>
          </div>
          <div className="urgency-pricing">
            <span className="old-price">BDT {course.originalPrice.en}</span>
            <span className="new-price">BDT {course.price.en}</span>
            <button onClick={handleEnrollClick} className="btn btn-sm btn-accent font-bold">
              {lang === 'en' ? 'Claim Offer' : 'অফারটি নিন'}
            </button>
          </div>
        </div>
      </section>

      {/* Outlined Course Features */}
      <section className="why-learn-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>{lang === 'en' ? 'Key Features of This Course' : 'এই কোর্সের মূল বৈশিষ্ট্যসমূহ'}</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">
              {lang === 'en' 
                ? 'Structured guidelines built by top professionals to help you master compliance tasks.'
                : 'কর্মক্ষেত্রে আপনার কাজের দক্ষতা বাড়াতে শীর্ষ পেশাদারদের দ্বারা সাজানো বিশেষ নির্দেশিকা।'}
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card glass-card">
              <div className="card-header-icon"><i className="fa-solid fa-graduation-cap"></i></div>
              <h3>{lang === 'en' ? 'In-demand Training Focus' : 'চাহিদা সম্পন্ন বাস্তব প্রশিক্ষণ'}</h3>
              <p className="card-intro-desc">{lang === 'en' ? 'Topics and compliance formats you will master:' : 'যে বিষয়গুলো আপনি হাতে-কলমে শিখবেন:'}</p>
              <ul className="why-list">
                {course.features.map((f, i) => (
                  <li key={i}>
                    <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                    <div><strong>{f[lang]}</strong></div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="why-card glass-card highlighted-border">
              <div className="card-header-icon gold-icon"><i className="fa-solid fa-briefcase"></i></div>
              <h3>{lang === 'en' ? 'Professional Benefits' : 'পেশাদার ক্ষেত্রে সুবিধা'}</h3>
              <p className="card-intro-desc">{lang === 'en' ? 'Accelerate your career with E-Lawyers certificates:' : 'ই-লয়ার্স সার্টিফিকেটের মাধ্যমে কর্মজীবন উন্নত করুন:'}</p>
              <ul className="why-list">
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div><strong>{lang === 'en' ? 'Hands-on Skillsets:' : 'বাস্তব কর্মদক্ষতা:'}</strong> {lang === 'en' ? 'Apply theoretical clauses directly on mock client files.' : 'তাত্ত্বিক নিয়মগুলো সরাসরি মক্কেলের ফাইলে প্রয়োগ করা শিখুন।'}</div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div><strong>{lang === 'en' ? 'Career Advancements:' : 'ক্যারিয়ারে উন্নতি:'}</strong> {lang === 'en' ? 'A verifiable credential to showcase on LinkedIn or in CV.' : 'লিঙ্কডইন বা সিভিতে প্রদর্শন করার মতো ভেরিফাইড ক্রেডেনশিয়াল।'}</div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div><strong>{lang === 'en' ? 'Personal Application:' : 'ব্যক্তিগত স্বনির্ভরতা:'}</strong> {lang === 'en' ? 'Manage your own and your business compliance effortlessly.' : 'নিজের এবং নিজের ব্যবসার কমপ্লায়েন্স নিজেই সহজে করতে পারবেন।'}</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="outcomes-section section-padding bg-light">
        <div className="container">
          <div className="section-title text-center">
            <h2>{lang === 'en' ? 'Learning Outcomes' : 'লার্নিং আউটকামস (আপনি যা শিখবেন)'}</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">{lang === 'en' ? 'What you will confidently perform after completing this training program:' : 'এই ট্রেনিংটি সফলভাবে সম্পন্ন করার পর আপনি যা করতে পারবেন:'}</p>
          </div>

          <div className="outcomes-grid">
            {course.outcomes.map((outcome, idx) => (
              <div className="outcome-card" key={idx}>
                <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
                <p>{outcome[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Course Curriculum */}
      <section id="curriculum" className="curriculum-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>{lang === 'en' ? 'Complete Course Curriculum' : 'সম্পূর্ণ কোর্স কারিকুলাম'}</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">
              {lang === 'en'
                ? 'Structured modules featuring video lectures, handouts, slides, and quizzes.'
                : 'ভিডিও লেকচার, হ্যান্ডআউট, স্লাইড এবং কুইজ সমৃদ্ধ সাজানো মডিউলসমূহ।'}
            </p>
          </div>

          <div className="accordion-container">
            {course.modules.map((mod, idx) => (
              <div className={`accordion-item ${activeModule === idx ? 'active' : ''}`} key={idx}>
                <button className="accordion-header" onClick={() => handleToggleModule(idx)}>
                  <div className="module-title-wrapper">
                    <span className="module-number">{mod.number}</span>
                    <h3>{mod.title[lang]}</h3>
                  </div>
                  <div className="accordion-icon">
                    <i className={`fa-solid ${activeModule === idx ? 'fa-minus' : 'fa-plus'}`}></i>
                  </div>
                </button>
                <div className="accordion-content" style={{ maxHeight: activeModule === idx ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                  <div className="module-details">
                    <h4>{lang === 'en' ? 'Topics Covered:' : 'আলোচ্য বিষয়সমূহ:'}</h4>
                    <ul className="topics-list">
                      {mod.topics[lang].map((topic, i) => (
                        <li key={i}>{topic}</li>
                      ))}
                    </ul>
                    <div className="materials-included">
                      <strong>{lang === 'en' ? 'Materials Included:' : 'উপকরণসমূহ:'}</strong>
                      <span>🎥 Video Lectures</span>
                      <span>📖 Downloadable Notes</span>
                      <span>📊 PPT Slides</span>
                      <span>📝 Quiz</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="certificate-section section-padding bg-light">
        <div className="container cert-grid">
          <div className="cert-content">
            <span className="cert-badge"><i className="fa-solid fa-star"></i> Professional Recognition</span>
            <h2>{lang === 'en' ? 'Get a Certified Advantage' : 'সার্টিফিকেট অর্জন করুন'}</h2>
            <p>
              {lang === 'en'
                ? 'Upon successful completion of the course modules, you will receive a verifiable Certificate of Completion from E-Lawyers Academy.'
                : 'কোর্সের সকল মডিউল সফলভাবে সম্পন্ন করার পর আপনি ই-লয়ার্স একাডেমি থেকে একটি ভেরিফায়েবল সার্টিফিকেট লাভ করবেন।'}
            </p>
            
            <div className="cert-benefits">
              <div className="benefit-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <h4>{lang === 'en' ? 'Professional Recognition' : 'পেশাগত স্বীকৃতি'}</h4>
                  <p>{lang === 'en' ? 'Display your mastery in relevant compliance regulations.' : 'সংশ্লিষ্ট কমপ্লায়েন্স নীতিমালায় আপনার দক্ষতা প্রদর্শন করুন।'}</p>
                </div>
              </div>
              <div className="benefit-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <h4>LinkedIn Profile Enhancement</h4>
                  <p>{lang === 'en' ? 'Share your credentials to attract global or local clients.' : 'নিজের লিঙ্কডইন প্রোফাইলে ভেরিফাইড সার্টিফিকেট যোগ করুন।'}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="cert-img-wrapper">
            <img src="/assets/certificate_mockup.png" alt="E-Lawyers Academy Certificate Mockup" className="cert-img" />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section section-padding bg-dark text-white">
        <div className="pricing-bg-accent"></div>
        <div className="container">
          <div className="section-title text-center">
            <h2 className="text-white">{lang === 'en' ? 'Choose Your Professional Growth' : 'দক্ষতা বৃদ্ধিতে আজই যুক্ত হোন'}</h2>
            <div className="title-bar bg-gold"></div>
            <p className="section-subtitle text-white-mute">{lang === 'en' ? 'Invest in a lifetime asset. Learn from the experts.' : 'আজীবন কাজের দক্ষতা বাড়াতে বিনিয়োগ করুন। বিশেষজ্ঞদের কাছ থেকে শিখুন।'}</p>
          </div>

          <div className="pricing-wrapper">
            <div className="pricing-card">
              <div className="popular-ribbon">{lang === 'en' ? 'Best Value' : 'সেরা মূল্য'}</div>
              <div className="card-title">
                <h3>{course.title[lang]}</h3>
                <p>{lang === 'en' ? 'Complete Academy Access' : 'সম্পূর্ণ একাডেমি অ্যাক্সেস'}</p>
              </div>
              <div className="pricing-amount">
                <div className="old-price-box">
                  <span className="lbl">Regular Price:</span>
                  <span className="price strike-through">BDT {course.originalPrice.en}</span>
                </div>
                <div className="new-price-box">
                  <span className="lbl">Offer Price:</span>
                  <span className="price accent-color">BDT {course.price.en}</span>
                </div>
                <p className="saving-tag">{lang === 'en' ? 'You Save 40%' : 'আপনি ৪০% সঞ্চয় করছেন'}</p>
              </div>
              
              <ul className="pricing-features">
                <li><i className="fa-solid fa-circle-check text-green"></i> {course.highlights.duration[lang]} Recorded Video Lectures</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Downloadable Handouts, Notes & PPTs</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Interactive Compliance Checklists</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Lifetime Course Access</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Verifiable Certificate Included</li>
              </ul>

              <div className="pricing-action">
                <button onClick={handleEnrollClick} className="btn btn-lg btn-primary btn-block pulse-btn">
                  {lang === 'en' ? 'Enroll and Start Learning Now' : 'এনরোল করুন এবং এখনই শিখা শুরু করুন'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Your Instructors */}
      <section className="instructor-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>{lang === 'en' ? 'Meet Your Instructors' : 'ইনস্ট্রাক্টরদের সাথে পরিচিত হোন'}</h2>
            <div className="title-bar"></div>
          </div>

          {/* Instructor 1 */}
          <div className="instructor-card glass-card">
            <div className="instructor-avatar-col">
              <img src="/assets/instructor_ekramul.jpg" alt="Ekramul Islam Khandaker" className="instructor-img" />
            </div>
            <div className="instructor-details-col">
              <h3>Ekramul Islam Khandaker</h3>
              <p className="instructor-title">Founding Member, E-Lawyers</p>
              <p className="instructor-sub">Corporate Advisory & Tax Consultant</p>
              <div className="instructor-bio">
                <p>Ekramul Islam Khandaker is a Founding Member of E-Lawyers and a highly experienced professional in corporate advisory, taxation, and regulatory compliance in Bangladesh. He has extensive expertise in guiding businesses through complex legal, financial, and regulatory frameworks, ensuring proper structuring and long-term compliance.</p>
              </div>
            </div>
          </div>

          {/* Instructor 2 */}
          <div className="instructor-card glass-card">
            <div className="instructor-avatar-col">
              <img src="/assets/instructor_anamul.png" alt="Advocate Anamul Haque" className="instructor-img" />
            </div>
            <div className="instructor-details-col">
              <h3>Advocate Anamul Haque</h3>
              <p className="instructor-title">Founding Member, E-Lawyers</p>
              <p className="instructor-sub">Supreme Court Advocate & Corporate Law Practitioner</p>
              <div className="instructor-bio">
                <p>Advocate Anamul Haque is a Founding Member of E-Lawyers and an experienced legal practitioner specializing in corporate and commercial law in Bangladesh. He provides comprehensive legal support including contract drafting, legal vetting, dispute resolution, and regulatory compliance advisory.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="faq-section section-padding bg-light">
        <div className="container">
          <div className="section-title text-center">
            <h2>{lang === 'en' ? 'Frequently Asked Questions' : 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলী'}</h2>
            <div className="title-bar"></div>
          </div>

          <div className="faq-accordion-container">
            {course.faqs.map((faq, idx) => (
              <div className={`faq-item ${activeFaq === idx ? 'active' : ''}`} key={idx}>
                <button className="faq-header" onClick={() => handleToggleFaq(idx)}>
                  <span>{faq.q[lang]}</span>
                  <span className="faq-icon">
                    <i className={`fa-solid ${activeFaq === idx ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                  </span>
                </button>
                <div className="faq-content" style={{ maxHeight: activeFaq === idx ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                  <p>{faq.a[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Enroll Bar */}
      <div className={`sticky-enroll-bar ${isStickyVisible ? 'visible' : ''}`} id="stickyEnrollBar">
        <div className="sticky-container">
          <div className="sticky-info">
            <span className="course-name-tag">{course.title[lang]}</span>
            <div className="sticky-price-row">
              <span className="sticky-old strike-through">BDT {course.originalPrice.en}</span>
              <span className="sticky-new">BDT {course.price.en}</span>
            </div>
          </div>
          <button onClick={handleEnrollClick} className="btn btn-primary">{lang === 'en' ? 'Enroll Now' : 'এখনই ভর্তি হোন'}</button>
        </div>
      </div>

      {/* WhatsApp Support Floating Widget */}
      <div className="whatsapp-widget-wrapper" id="whatsappWidget">
        <div className={`whatsapp-chat-box ${isWhatsappOpen ? 'visible' : ''}`} id="whatsappBox">
          <div className="chat-box-header">
            <div className="chat-avatar"><i className="fa-brands fa-whatsapp"></i></div>
            <div className="chat-title">
              <h4>E-Lawyers Academy Helpdesk</h4>
              <p>Online | Ask about the course</p>
            </div>
            <button className="chat-close-btn" id="closeWhatsappBox" onClick={(e) => { e.stopPropagation(); setIsWhatsappOpen(false); }}><i className="fa-solid fa-xmark"></i></button>
          </div>
          <div className="chat-box-body">
            <p className="chat-bubble admin">আসসালামু আলাইকুম। E-Lawyers Academy-তে আপনাকে স্বাগতম।</p>
            <p className="chat-bubble admin">কোর্স সম্পর্কিত যেকোনো প্রশ্ন বা সহায়তার জন্য নিচের বাটনে ক্লিক করে আমাদের সাথে সরাসরি WhatsApp-এ যুক্ত হোন।</p>
          </div>
          <div className="chat-box-footer">
            <a href={`https://wa.me/8801313583838?text=${encodeURIComponent(course.whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="whatsapp-send-btn">
              <i className="fa-brands fa-whatsapp"></i> Chat on WhatsApp
            </a>
          </div>
        </div>
        <button className="whatsapp-btn" id="toggleWhatsappBtn" onClick={(e) => { e.stopPropagation(); setIsWhatsappOpen(!isWhatsappOpen); }}>
          <i className="fa-brands fa-whatsapp"></i>
          <span className="whatsapp-tooltip">{lang === 'en' ? 'Have questions?' : 'কোর্স সংক্রান্ত প্রশ্ন আছে?'}</span>
        </button>
      </div>

      {/* Preview Video Player Modal */}
      {isVideoOpen && (
        <div className="modal-overlay visible" id="videoModal" onClick={(e) => { if (e.target === e.currentTarget) setIsVideoOpen(false); }}>
          <div className="modal-card modal-video">
            <button className="modal-close" id="closeVideoModal" onClick={() => setIsVideoOpen(false)}><i className="fa-solid fa-xmark"></i></button>
            <div className="video-container-iframe">
              <iframe 
                title={`${course.title.en} Preview`} 
                src={`https://www.youtube.com/embed/${course.youtubeId}?autoplay=1`} 
                className="w-full h-full border-0"
                style={{ minHeight: '380px', aspectRatio: '16/9' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademyCourseDetailPage;
