import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import './AcademyLandingPage.css';
import { submitWebsiteRequest } from '../lib/websiteRequestIntake';
import { auth } from '../firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail, 
  signOut,
  User 
} from 'firebase/auth';

const AcademyLandingPage: React.FC = () => {
  // Authentication states
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Auth form inputs
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  // Sync auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setSubmittingAuth(true);
    try {
      await signInWithEmailAndPassword(auth, authEmail, authPassword);
      setAuthSuccess('Successfully signed in! Loading page...');
    } catch (err: any) {
      console.error(err);
      let friendlyMessage = 'Failed to sign in. Please check your credentials.';
      if (err.code === 'auth/invalid-credential') {
        friendlyMessage = 'Incorrect email or password. Please try again.';
      } else if (err.code === 'auth/invalid-email') {
        friendlyMessage = 'Please enter a valid email address.';
      }
      setAuthError(friendlyMessage);
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setSubmittingAuth(true);
    try {
      await createUserWithEmailAndPassword(auth, authEmail, authPassword);
      setAuthSuccess('Account successfully created! Welcome to Academy.');
    } catch (err: any) {
      console.error(err);
      let friendlyMessage = 'Failed to create account. Please try again.';
      if (err.code === 'auth/email-already-in-use') {
        friendlyMessage = 'This email is already registered. Please sign in instead.';
      } else if (err.code === 'auth/weak-password') {
        friendlyMessage = 'Password should be at least 6 characters long.';
      }
      setAuthError(friendlyMessage);
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setSubmittingAuth(true);
    try {
      await sendPasswordResetEmail(auth, authEmail);
      setAuthSuccess('Password reset link sent! Check your inbox.');
    } catch (err: any) {
      console.error(err);
      let friendlyMessage = 'Failed to send password reset email.';
      if (err.code === 'auth/user-not-found') {
        friendlyMessage = 'No account found with this email address.';
      } else if (err.code === 'auth/invalid-email') {
        friendlyMessage = 'Please enter a valid email address.';
      }
      setAuthError(friendlyMessage);
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setAuthEmail('');
      setAuthPassword('');
      setAuthName('');
      setAuthError('');
      setAuthSuccess('');
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  // Accordion states
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Widget visibility states
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Countdown timer states
  const [hours, setHours] = useState('00');
  const [minutes, setMinutes] = useState('00');
  const [seconds, setSeconds] = useState('00');



  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [paymentChannel, setPaymentChannel] = useState<'mobile' | 'card'>('mobile');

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
    const timerKey = 'tax_course_timer_end';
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
  }, []);

  // Sticky Bar visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsStickyVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const handleEnrollClick = () => {
    window.location.href = 'https://blog.accounticca.com/training';
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem('lms_enroll_name', checkoutName);
    sessionStorage.setItem('lms_enroll_email', checkoutEmail);
    sessionStorage.setItem('lms_enroll_phone', checkoutPhone);

    // Sync course enrollment request to unified intake & Notion
    submitWebsiteRequest({
      requestType: 'Academy Enrollment',
      name: checkoutName.trim(),
      email: checkoutEmail.trim(),
      phone: checkoutPhone.trim(),
      subject: 'Personal Income Tax e-Return Course (BDT 2,999)',
      message: `Course enrollment checkout submitted via ${paymentChannel === 'mobile' ? 'Mobile Banking (bKash/Nagad)' : 'Card (Visa/Mastercard)'}.`,
      extraFields: {
        Course: 'Personal Income Tax e-Return Course',
        'Course Code': 'TAX-101',
        Price: 'BDT 2,999',
        'Payment Channel': paymentChannel === 'mobile' ? 'Mobile Banking (bKash/Nagad)' : 'Card (Visa/Mastercard)',
      },
    }).catch((err) => console.warn('Academy enrollment Notion sync notice:', err));

    setIsCheckoutOpen(false);
    
    alert('Thank you! Your enrollment request has been submitted successfully. Our academy team will reach out with your access details shortly.');
    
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
        <title>Personal Income Tax e-Return Course | E-Lawyers Academy</title>
        <meta name="description" content="Master Personal Income Tax Return Filing in Bangladesh. Learn Practical Income Tax Return Preparation, Tax Calculation, Tax Rebate, and e-Return Submission under the Income Tax Act 2023." />
        <meta name="keywords" content="Income Tax Bangladesh, Tax Return Filing, e-Return submission, Bangladesh Tax Law, E-Lawyers Academy, Ekramul Islam, Anamul Haque, Abu Hanif, Tax Course" />
        <meta name="author" content="E-Lawyers Academy" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Master Personal Income Tax Return Filing in Bangladesh | E-Lawyers Academy" />
        <meta property="og:description" content="Practical Income Tax preparation, calculations, and e-Return submission based on Income Tax Act 2023. Recorded course, lifetime access, certificate." />
        <meta property="og:image" content="/assets/hero_tax_banner.png" />
        <meta property="og:type" content="website" />

        {/* Google Schema Course Structured Data */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Course",
              "name": "Personal Income Tax e-Return Course",
              "description": "Master Personal Income Tax Return Filing in Bangladesh. Learn Practical Income Tax Return Preparation, Tax Calculation, Tax Rebate, and e-Return Submission under the Income Tax Act 2023.",
              "provider": {
                "@type": "Organization",
                "name": "E-Lawyers Academy",
                "sameAs": "https://elawyersbd.com"
              },
              "offers": {
                "@type": "Offer",
                "category": "Paid",
                "price": "2999",
                "priceCurrency": "BDT"
              },
              "courseCode": "TAX-101",
              "hasCourseInstance": {
                "@type": "CourseInstance",
                "courseMode": "Online",
                "duration": "PT15H",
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
            }
          `}
        </script>

        {/* CSS stylesheets & fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Helmet>


      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="tagline"><i className="fa-solid fa-graduation-cap"></i> Complete Recorded Program</span>
            <h1>Master Personal Income Tax Return Filing in <em>Bangladesh</em></h1>
            <p className="hero-desc">Learn Practical Income Tax Return Preparation, Tax Calculation, Tax Rebate, e-Return Submission, and Real-Life Case Studies under the <strong>Income Tax Act 2023</strong>.</p>
            
            <ul className="hero-checklist">
              <li><i className="fa-solid fa-circle-check"></i> 100% Recorded Course & Learn at Your Own Pace</li>
              <li><i className="fa-solid fa-circle-check"></i> বাংলা ভাষায় সম্পূর্ণ কোর্স (Complete Bengali Medium)</li>
              <li><i className="fa-solid fa-circle-check"></i> Practical Tax Return Preparation & Case Studies</li>
              <li><i className="fa-solid fa-circle-check"></i> Certificate of Completion Included</li>
            </ul>

            <div className="hero-actions">
              <button onClick={handleEnrollClick} className="btn btn-lg btn-primary btn-glow pulse-btn">Enroll in Course <i className="fa-solid fa-arrow-right"></i></button>
              <a href="#curriculum" className="btn btn-lg btn-secondary">Explore Curriculum <i className="fa-solid fa-bars-staggered"></i></a>
            </div>
          </div>
          <div className="hero-media">
            <div className="media-wrapper">
              <img src="/assets/hero_tax_banner.png" alt="Personal Income Tax Course Cover" className="hero-img" />
              <div className="play-overlay" id="playBtn" onClick={() => setIsVideoOpen(true)}>
                <div className="play-btn-circle">
                  <i className="fa-solid fa-play"></i>
                </div>
                <span className="play-text">Watch Course Preview</span>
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
              <h4>15+ Hours</h4>
              <p>In-depth Learning Content</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-solid fa-cubes"></i></div>
            <div className="strip-info">
              <h4>09 Modules</h4>
              <p>Comprehensive Curriculum</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-regular fa-file-pdf"></i></div>
            <div className="strip-info">
              <h4>Class Notes</h4>
              <p>Downloadable PDFs</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon"><i className="fa-solid fa-list-check"></i></div>
            <div className="strip-info">
              <h4>Module Quizzes</h4>
              <p>Assess Your Understanding</p>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Countdown Section */}
      <section className="urgency-banner">
        <div className="container urgency-flex">
          <div className="urgency-text">
            <h3><i className="fa-solid fa-fire-flame-curved"></i> Special Limited Time Offer!</h3>
            <p>Enroll now and save 40% on standard registration.</p>
          </div>
          <div className="countdown-container">
            <div className="timer-box">
              <span id="hours" className="timer-num">{hours}</span>
              <span className="timer-lbl">Hours</span>
            </div>
            <span className="timer-colon">:</span>
            <div className="timer-box">
              <span id="minutes" className="timer-num">{minutes}</span>
              <span className="timer-lbl">Mins</span>
            </div>
            <span className="timer-colon">:</span>
            <div className="timer-box">
              <span id="seconds" className="timer-num">{seconds}</span>
              <span className="timer-lbl">Secs</span>
            </div>
          </div>
          <div className="urgency-pricing">
            <span className="old-price">BDT 5,000</span>
            <span className="new-price">BDT 2,999</span>
            <button onClick={handleEnrollClick} className="btn btn-sm btn-accent font-bold">Claim Offer</button>
          </div>
        </div>
      </section>

      {/* Why Learn & Careers Section */}
      <section className="why-learn-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Why Learn Personal Income Tax Return Filing?</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">Tax compliance is now mandatory for many individuals in Bangladesh under the Income Tax Act 2023. Thousands seek expert support each year.</p>
          </div>

          <div className="why-grid">
            {/* Column 1: Client Pain Points */}
            <div className="why-card glass-card">
              <div className="card-header-icon"><i className="fa-solid fa-file-invoice-dollar"></i></div>
              <h3>High-Demand Tax Support Areas</h3>
              <p className="card-intro-desc">Every year, taxpayers in Bangladesh seek professional assistance for the following mandatory activities:</p>
              <ul className="why-list">
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Tax Return Preparation:</strong> Correctly organizing tax documents and assessing taxable margins.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>e-Return Submission:</strong> Navigating the NBR online tax portal for smooth submission.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Strategic Tax Planning:</strong> Helping clients structure assets legally to save on taxes.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Tax Rebate Optimization:</strong> Maximizing calculations for investments and allowances.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Wealth Statement Preparation:</strong> Accurately matching assets with income to prevent audits.
                  </div>
                </li>
              </ul>
            </div>

            {/* Column 2: Career Opportunities */}
            <div className="why-card glass-card highlighted-border">
              <div className="card-header-icon gold-icon"><i className="fa-solid fa-briefcase"></i></div>
              <h3>Build Lucrative Practical Skills</h3>
              <p className="card-intro-desc">This course equips you with actionable tax skills that directly translate to these professional avenues:</p>
              <ul className="why-list">
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Professional Practice:</strong> Set up your own independent tax consultancy firm in Bangladesh.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Freelance Tax Services:</strong> Handle returns remotely for individual clients during tax season.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Corporate Tax Support:</strong> Add high-value skills to your resume for accounting and legal jobs.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Personal Compliance:</strong> File your own taxes and manage family assets without needing external agencies.
                  </div>
                </li>
                <li>
                  <span className="list-bullet"><i className="fa-solid fa-chevron-right"></i></span>
                  <div>
                    <strong>Career Growth:</strong> Accelerated promotions for finance executives and legal advisors.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Enroll */}
      <section className="who-enroll-section section-padding-bottom">
        <div className="container">
          <div className="section-title text-center">
            <h2>Who Should Enroll in This Program?</h2>
            <div className="title-bar"></div>
          </div>
          
          <div className="audience-grid">
            <div className="audience-tag"><i className="fa-solid fa-user-graduate"></i> Students</div>
            <div className="audience-tag"><i className="fa-solid fa-calculator"></i> Accountants</div>
            <div className="audience-tag"><i className="fa-solid fa-money-bill-trend-up"></i> Finance Professionals</div>
            <div className="audience-tag"><i className="fa-solid fa-percent"></i> Tax Practitioners</div>
            <div className="audience-tag"><i className="fa-solid fa-shop"></i> Business Owners</div>
            <div className="audience-tag"><i className="fa-solid fa-user-tie"></i> Entrepreneurs</div>
            <div className="audience-tag"><i className="fa-solid fa-laptop-code"></i> Freelancers</div>
            <div className="audience-tag"><i className="fa-solid fa-scale-balanced"></i> Lawyers</div>
            <div className="audience-tag"><i className="fa-solid fa-chart-line"></i> Company Executives</div>
            <div className="audience-tag"><i className="fa-solid fa-users"></i> Anyone Interested in Tax</div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="outcomes-section section-padding bg-light">
        <div className="container">
          <div className="section-title text-center">
            <h2>Learning Outcomes</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">What you will confidently perform after completing E-Lawyers Academy's recorded training program:</p>
          </div>

          <div className="outcomes-grid">
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Understand the Bangladesh Income Tax System comprehensively</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Calculate Taxable Income according to modern rules</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Prepare Individual Tax Returns with 100% accuracy</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Calculate Tax Rebate accurately on qualifying investments</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Prepare detailed Wealth Statements without discrepancy</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Determine Minimum Tax guidelines correctly</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Prepare salary structure and Salary Income Returns</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Assess House Property & Rental Income Returns</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Analyze Sole Proprietorship Business Income Returns</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Structure and Prepare Partnership Income Returns</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Submit e-Return Online via the NBR single portal</p>
            </div>
            <div className="outcome-card">
              <div className="outcome-icon"><i className="fa-solid fa-check"></i></div>
              <p>Handle client tax files professionally and confidently</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Course Curriculum */}
      <section id="curriculum" className="curriculum-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Complete Course Curriculum</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">09 Comprehensive Modules featuring recorded video, slides, checklists, and quizzes.</p>
          </div>

          <div className="accordion-container">
            {/* Module 01 */}
            <div className={`accordion-item ${activeModule === 0 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(0)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 01</span>
                  <h3>Basic Tax Concepts</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 0 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 0 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Introduction to Tax and Income Tax</li>
                    <li>Taxpayer Identification (TIN)</li>
                    <li>Tax Year and Income Year</li>
                    <li>Tax Rates and Exemptions</li>
                    <li>Resident and Non-Resident Status</li>
                    <li>Types of Taxable Income</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 02 */}
            <div className={`accordion-item ${activeModule === 1 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(1)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 02</span>
                  <h3>Income Heads, Tax Calculation & Tax Rebate</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 1 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 1 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Salary Income Assessment</li>
                    <li>Business Income Analysis</li>
                    <li>House Property & Rental Income</li>
                    <li>Capital Gain Assessment</li>
                    <li>Tax Rebate Calculations</li>
                    <li>Minimum Tax Guidelines</li>
                    <li>Surcharge (Asset-based Surcharge)</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 03 */}
            <div className={`accordion-item ${activeModule === 2 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(2)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 03</span>
                  <h3>Income Tax Return for Salaried Persons</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 2 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 2 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Salary Structure Analysis</li>
                    <li>Exemptions and Allowances (PF, Gratuity, etc.)</li>
                    <li>Government Employee Return Filing</li>
                    <li>Private Sector Employee Return filing</li>
                    <li>Practical Return Form preparation & Case Studies</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 04 */}
            <div className={`accordion-item ${activeModule === 3 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(3)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 04</span>
                  <h3>Income Tax Return for House Rent Income</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 3 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 3 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Rental Income Calculation & Verification</li>
                    <li>Allowable Expenses & Deductions (Repair, maintenance, tax)</li>
                    <li>Tax Computation for House Owners</li>
                    <li>Practical Return Preparation with Mock Clients</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 05 */}
            <div className={`accordion-item ${activeModule === 4 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(4)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 05</span>
                  <h3>Income Tax Return from Business Income</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 4 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 4 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Business Income Assessment Principles</li>
                    <li>Allowable & Disallowable Business Expenses</li>
                    <li>Sole Proprietorship Return Preparation</li>
                    <li>Professional Income Return (Doctors, Engineers, Lawyers)</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 06 */}
            <div className={`accordion-item ${activeModule === 5 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(5)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 06</span>
                  <h3>Capital Gain & Financial Asset Income</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 5 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 5 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Capital Gain Calculation & Exemptions</li>
                    <li>Share Trading Income (Capital Gain on stocks)</li>
                    <li>Income from Securities, FDR, and Savings Certificates</li>
                    <li>Practical Tax Treatment for Financial Assets</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 07 */}
            <div className={`accordion-item ${activeModule === 6 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(6)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 07</span>
                  <h3>Partnership Firm Tax Return</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 6 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 6 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Partnership Firm Taxation Principles</li>
                    <li>Calculating Partner's Tax Liability and Profit Share</li>
                    <li>Dissolution & Succession Issues related to tax</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 08 */}
            <div className={`accordion-item ${activeModule === 7 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(7)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 08</span>
                  <h3>Withholding Tax & Return Submission</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 7 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 7 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Tax Deduction at Source (TDS) mechanics</li>
                    <li>Withholding Compliance & Certificate Collection</li>
                    <li>Tax Deposit Process (Challan submission)</li>
                    <li>Verification and Return Submission Protocol</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module 09 */}
            <div className={`accordion-item ${activeModule === 8 ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => handleToggleModule(8)}>
                <div className="module-title-wrapper">
                  <span className="module-number">Module 09</span>
                  <h3>Company Return & Audit Overview</h3>
                </div>
                <div className="accordion-icon">
                  <i className={`fa-solid ${activeModule === 8 ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </button>
              <div className="accordion-content" style={{ maxHeight: activeModule === 8 ? '500px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <div className="module-details">
                  <h4>Topics Covered:</h4>
                  <ul className="topics-list">
                    <li>Introduction to Corporate Company Returns</li>
                    <li>Audit Process & Mandatory Disclosures</li>
                    <li>Handling Tax Investigation & Queries</li>
                    <li>Audit Report Review from tax perspective</li>
                  </ul>
                  <div className="materials-included">
                    <strong>Materials Included:</strong>
                    <span>🎥 Video Lectures</span>
                    <span>📖 Downloadable Notes</span>
                    <span>📊 PPT Slides</span>
                    <span>📝 Quiz</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Course Materials Included */}
      <section className="materials-section section-padding bg-light">
        <div className="container">
          <div className="section-title text-center">
            <h2>What's Included in Your Enrollment?</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">Students will receive the complete tax tool-kit to work confidently on any client file.</p>
          </div>

          <div className="materials-grid">
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-video"></i></div>
              <h3>Recorded Video Lectures</h3>
              <p>Clear, step-by-step videos accessible 24/7 on laptop or phone.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-file-pdf"></i></div>
              <h3>Downloadable PDF Notes</h3>
              <p>Structured summary notes for quick review during return drafting.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-file-powerpoint"></i></div>
              <h3>PowerPoint Slides</h3>
              <p>Visual aids and reference charts explaining tax guidelines clearly.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-briefcase"></i></div>
              <h3>Practical Case Studies</h3>
              <p>Real-world datasets from various income heads in Bangladesh.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-paste"></i></div>
              <h3>Sample Tax Returns</h3>
              <p>Pre-filled forms for reference when filling out client submissions.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-calculator"></i></div>
              <h3>Tax Calculation Worksheets</h3>
              <p>Interactive templates to calculate rebate, margins, and final tax.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-display"></i></div>
              <h3>e-Return Filing Demonstrations</h3>
              <p>Video screen-recordings of NBR submissions for online accounts.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-pen-to-square"></i></div>
              <h3>Module-wise Quizzes</h3>
              <p>Online assessments to test your compliance knowledge.</p>
            </div>
            <div className="material-card">
              <div className="material-icon"><i className="fa-solid fa-award"></i></div>
              <h3>Verifiable Certificate</h3>
              <p>Add credentials to your name from E-Lawyers Academy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="certificate-section section-padding">
        <div className="container cert-grid">
          <div className="cert-content">
            <span className="cert-badge"><i className="fa-solid fa-star"></i> Professional Recognition</span>
            <h2>Get a Certified Advantage</h2>
            <p>Upon successful completion of the course and online modules, you will receive a verifiable <strong>Certificate of Completion</strong> from <strong>E-Lawyers Academy</strong>.</p>
            
            <div className="cert-benefits">
              <div className="benefit-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <h4>Professional Recognition</h4>
                  <p>Display your mastery of Bangladesh Income Tax Act 2023.</p>
                </div>
              </div>
              <div className="benefit-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <h4>LinkedIn Profile Enhancement</h4>
                  <p>Share your credentials to attract global or local clients.</p>
                </div>
              </div>
              <div className="benefit-item">
                <i className="fa-solid fa-check-double"></i>
                <div>
                  <h4>Career Advancement</h4>
                  <p>Stand out in promotions and corporate placements.</p>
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
            <h2 className="text-white">Choose Your Professional Growth</h2>
            <div className="title-bar bg-gold"></div>
            <p className="section-subtitle text-white-mute">Invest in a lifetime asset. Start submitting returns professionally.</p>
          </div>

          <div className="pricing-wrapper">
            <div className="pricing-card">
              <div className="popular-ribbon">Best Value</div>
              <div className="card-title">
                <h3>Full Recorded Course</h3>
                <p>Self-Paced Learning Program</p>
              </div>
              <div className="pricing-amount">
                <div className="old-price-box">
                  <span className="lbl">Regular Price:</span>
                  <span className="price strike-through">BDT 5,000</span>
                </div>
                <div className="new-price-box">
                  <span className="lbl">Offer Price:</span>
                  <span className="price accent-color">BDT 2,999</span>
                </div>
                <p className="saving-tag">You Save 40% (BDT 2,001)</p>
              </div>
              
              <ul className="pricing-features">
                <li><i className="fa-solid fa-circle-check text-green"></i> 15+ Hours Recorded Video Lectures</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Downloadable Notes, PPTs & Worksheets</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Practical Tax Return Templates</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Lifetime Course Access</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> Verifiable Certificate Included</li>
                <li><i className="fa-solid fa-circle-check text-green"></i> 24/7 Mobile & Desktop Portal</li>
              </ul>

              <div className="pricing-action">
                <button onClick={handleEnrollClick} className="btn btn-lg btn-primary btn-block pulse-btn">Enroll and Start Learning Now</button>
              </div>

              <div className="pricing-guarantee">
                <i className="fa-solid fa-shield-heart"></i>
                <span>100% Satisfaction Guarantee. Risk-Free.</span>
              </div>
            </div>
          </div>

          {/* Trust Badge icons */}
          <div className="payment-trust-container text-center">
            <h4>Accepted Secure Payments</h4>
            <div className="payment-icons">
              <span className="pay-badge"><i className="fa-solid fa-wallet"></i> Mobile Banking (bKash, Nagad, Rocket)</span>
              <span className="pay-badge"><i className="fa-regular fa-credit-card"></i> Cards (Visa, MasterCard, Amex)</span>
              <span className="pay-badge"><i className="fa-solid fa-building-columns"></i> Internet Banking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Your Instructors */}
      <section className="instructor-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Meet Your Instructors</h2>
            <div className="title-bar"></div>
          </div>

          {/* Instructor 1: Ekramul */}
          <div className="instructor-card glass-card">
            <div className="instructor-avatar-col">
              <img src="/assets/instructor_ekramul.jpg" alt="Ekramul Islam Khandaker" className="instructor-img" />
            </div>
            <div className="instructor-details-col">
              <h3>Ekramul Islam Khandaker</h3>
              <p className="instructor-title">Founding Member, E-Lawyers</p>
              <p className="instructor-sub">Corporate Advisory & Tax Consultant</p>
              
              <div className="instructor-bio">
                <p>Ekramul Islam Khandaker is a Founding Member of E-Lawyers and a highly experienced professional in corporate advisory, taxation, and regulatory compliance in Bangladesh. He has extensive expertise in guiding businesses through complex legal, financial, and regulatory frameworks, ensuring proper structuring, risk mitigation, and long-term compliance.</p>
              </div>

              <h4>Expertise & Areas of Specialization:</h4>
              <ul className="expertise-tags">
                <li><i className="fa-solid fa-circle-notch"></i> Corporate Tax Planning</li>
                <li><i className="fa-solid fa-circle-notch"></i> VAT Compliance & Auditing</li>
                <li><i className="fa-solid fa-circle-notch"></i> Regulatory Compliance</li>
                <li><i className="fa-solid fa-circle-notch"></i> Financial Restructuring</li>
                <li><i className="fa-solid fa-circle-notch"></i> Company Secretarial Services</li>
              </ul>
            </div>
          </div>

          {/* Instructor 2: Anamul */}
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

              <h4>Expertise & Areas of Specialization:</h4>
              <ul className="expertise-tags">
                <li><i className="fa-solid fa-circle-notch"></i> Corporate Structuring</li>
                <li><i className="fa-solid fa-circle-notch"></i> Legal Drafting & Vetting</li>
                <li><i className="fa-solid fa-circle-notch"></i> Joint Ventures & FDI Advisory</li>
                <li><i className="fa-solid fa-circle-notch"></i> Alternative Dispute Resolution (ADR)</li>
                <li><i className="fa-solid fa-circle-notch"></i> Regulatory Licensing</li>
              </ul>
            </div>
          </div>

          {/* Instructor 3: Hanif */}
          <div className="instructor-card glass-card">
            <div className="instructor-avatar-col">
              <img src="/assets/instructor_hanif.png" alt="Md. Abu Hanif" className="instructor-img" />
            </div>
            <div className="instructor-details-col">
              <h3>Md. Abu Hanif</h3>
              <p className="instructor-title">CEO, E-Lawyers</p>
              <p className="instructor-sub">Corporate Management & Business Strategist</p>
              
              <div className="instructor-bio">
                <p>Md. Abu Hanif serves as the Chief Executive Officer of E-Lawyers, responsible for overall strategic direction, operational management, and business development of the firm. He brings strong expertise in corporate leadership, organizational growth, and service innovation.</p>
              </div>

              <h4>Expertise & Areas of Specialization:</h4>
              <ul className="expertise-tags">
                <li><i className="fa-solid fa-circle-notch"></i> Corporate Leadership</li>
                <li><i className="fa-solid fa-circle-notch"></i> Strategic Business Planning</li>
                <li><i className="fa-solid fa-circle-notch"></i> FDI Strategy & Policy Advisory</li>
                <li><i className="fa-solid fa-circle-notch"></i> Process Automation & Operations</li>
                <li><i className="fa-solid fa-circle-notch"></i> Client Relationship Management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="testimonials-section section-padding bg-light">
        <div className="container">
          <div className="section-title text-center">
            <h2>What Our Students Say</h2>
            <div className="title-bar"></div>
            <p className="section-subtitle">Real feedback from lawyers, corporate executives, and accountants across Bangladesh.</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="rating"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="testimonial-text">"As a practicing lawyer, tax returns were always intimidating. The step-by-step layout of salary and property rental heads in this course is incredibly practical. Highly recommended!"</p>
              <div className="student-info">
                <div className="avatar-placeholder">AH</div>
                <div>
                  <h4>Advocate Hasan Ahmed</h4>
                  <p>Dhaka Bar Association</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="rating"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="testimonial-text">"The e-Return filing demonstration is the best part. I submitted 12 returns online for my corporate colleagues this year alone. It easily recovered my course fee!"</p>
              <div className="student-info">
                <div className="avatar-placeholder">KS</div>
                <div>
                  <h4>Karim Siddique</h4>
                  <p>Senior Accountant, Brand Group</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="rating"><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i></div>
              <p className="testimonial-text">"Lifetime access is a huge benefit because tax laws update. The mentors explain complex clauses in simple Bangla. Best tax return course out there."</p>
              <div className="student-info">
                <div className="avatar-placeholder">NT</div>
                <div>
                  <h4>Nadia Tasnim</h4>
                  <p>Entrepreneur, E-Commerce Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="faq-section section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Frequently Asked Questions</h2>
            <div className="title-bar"></div>
          </div>

          <div className="faq-accordion-container">
            {/* FAQ 01 */}
            <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(0)}>
                <span>Is this course fully recorded?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 0 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 0 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>Yes, all lessons are pre-recorded and available 24/7. You can log in and watch the lectures at your own pace from your laptop, mobile, or tablet.</p>
              </div>
            </div>
            
            {/* FAQ 02 */}
            <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(1)}>
                <span>How long will I have access?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 1 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 1 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>You will receive lifetime access to the course lectures, downloadable handouts, slides, and all future updates. Whenever Bangladesh tax laws change, updates are posted here.</p>
              </div>
            </div>

            {/* FAQ 03 */}
            <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(2)}>
                <span>Will I receive a certificate?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 2 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 2 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>Yes. Upon completion of all modules and checking the lectures, you will receive a Certificate of Completion from E-Lawyers Academy that you can showcase on LinkedIn or in your physical resume.</p>
              </div>
            </div>

            {/* FAQ 04 */}
            <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(3)}>
                <span>Is this course suitable for beginners?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 3 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 3 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>Absolutely. The curriculum starts with foundational tax terminology, NBR laws, and basics, and gradually steps into complex assessments, salary structures, rentals, and company returns.</p>
              </div>
            </div>

            {/* FAQ 05 */}
            <div className={`faq-item ${activeFaq === 4 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(4)}>
                <span>Can I watch from mobile devices?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 4 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 4 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>Yes, E-Lawyers Academy portal is fully optimized for mobile devices. You can learn comfortably using chrome/safari browsers or our platform app.</p>
              </div>
            </div>

            {/* FAQ 06 */}
            <div className={`faq-item ${activeFaq === 5 ? 'active' : ''}`}>
              <button className="faq-header" onClick={() => handleToggleFaq(5)}>
                <span>Will course materials be downloadable?</span>
                <span className="faq-icon">
                  <i className={`fa-solid ${activeFaq === 5 ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </span>
              </button>
              <div className="faq-content" style={{ maxHeight: activeFaq === 5 ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.3s ease-out' }}>
                <p>Yes, all PDF notes, PowerPoint slides, tax rebate calculation spreadsheets, and sample tax returns are fully downloadable for offline reference.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="final-cta section-padding bg-dark text-white text-center">
        <div className="pricing-bg-accent"></div>
        <div className="container container-sm">
          <h2>Become a Skilled Tax Professional Today</h2>
          <p className="final-cta-subtitle">Gain practical knowledge of income tax return preparation and e-Return filing with real-life examples and professional guidance.</p>
          
          <div className="cta-highlights">
            <span><i className="fa-solid fa-infinity"></i> Lifetime Access</span>
            <span><i className="fa-solid fa-book-open"></i> Complete Materials</span>
            <span><i className="fa-solid fa-award"></i> Certificate Included</span>
            <span><i className="fa-solid fa-laptop"></i> Learn Anywhere</span>
          </div>

          <div className="final-cta-pricing">
            <span className="old-price">BDT 5,000</span>
            <span className="new-price accent-color">BDT 2,999</span>
          </div>

          <button onClick={handleEnrollClick} className="btn btn-lg btn-primary open-checkout-btn pulse-btn">Enroll and Get Instant Access</button>
        </div>
      </section>


      {/* Sticky Bottom Enroll Bar */}
      <div className={`sticky-enroll-bar ${isStickyVisible ? 'visible' : ''}`} id="stickyEnrollBar">
        <div className="sticky-container">
          <div className="sticky-info">
            <span className="course-name-tag">Personal Income Tax e-Return Course</span>
            <div className="sticky-price-row">
              <span className="sticky-old strike-through">BDT 5,000</span>
              <span className="sticky-new">BDT 2,999</span>
            </div>
          </div>
          <button onClick={handleEnrollClick} className="btn btn-primary">Enroll Now</button>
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
            <p className="chat-bubble admin">ট্যাক্স কোর্স সম্পর্কিত যেকোনো প্রশ্ন বা পেমেন্ট সংক্রান্ত সহায়তার জন্য নিচের বাটনে ক্লিক করে আমাদের সাথে সরাসরি WhatsApp-এ যুক্ত হোন।</p>
          </div>
          <div className="chat-box-footer">
            <a href="https://wa.me/8801313583838?text=Hi!%20I%20am%20interested%20in%20the%20Personal%20Income%20Tax%20e-Return%20Course." target="_blank" rel="noopener noreferrer" className="whatsapp-send-btn">
              <i className="fa-brands fa-whatsapp"></i> Chat on WhatsApp
            </a>
          </div>
        </div>
        <button className="whatsapp-btn" id="toggleWhatsappBtn" onClick={(e) => { e.stopPropagation(); setIsWhatsappOpen(!isWhatsappOpen); }}>
          <i className="fa-brands fa-whatsapp"></i>
          <span className="whatsapp-tooltip">কোর্স সংক্রান্ত প্রশ্ন আছে?</span>
        </button>
      </div>



      {/* Checkout Modal Form */}
      {isCheckoutOpen && (
        <div className="modal-overlay visible" id="checkoutModal" onClick={(e) => { if (e.target === e.currentTarget) setIsCheckoutOpen(false); }}>
          <div className="modal-card">
            <button className="modal-close" id="closeCheckoutModal" onClick={() => setIsCheckoutOpen(false)}><i className="fa-solid fa-xmark"></i></button>
            <div className="modal-header">
              <h2>Secure Enrollment Checklist</h2>
              <p>Fill out the fields to get instant access credentials on SMS & Email.</p>
            </div>
            <div className="modal-body">
              <div className="checkout-summary-bar">
                <span>Course: Personal Income Tax e-Return</span>
                <strong>BDT 2,999</strong>
              </div>

              <form id="checkoutForm" className="modal-form" onSubmit={handleCheckoutSubmit}>
                <div className="form-group">
                  <label>Your Full Name</label>
                  <input type="text" placeholder="Enter full name" required className="form-input" value={checkoutName} onChange={(e) => setCheckoutName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter active email address" required className="form-input" value={checkoutEmail} onChange={(e) => setCheckoutEmail(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Mobile Number (For Access SMS)</label>
                  <input type="tel" placeholder="e.g. 017XXXXXXXX" required className="form-input" value={checkoutPhone} onChange={(e) => setCheckoutPhone(e.target.value)} />
                </div>
                
                <div className="payment-method-selector">
                  <label>Select Payment Channel</label>
                  <div className="payment-channels">
                    <label className={`channel-option ${paymentChannel === 'mobile' ? 'active' : ''}`} onClick={() => setPaymentChannel('mobile')}>
                      <input type="radio" name="payment_channel" checked={paymentChannel === 'mobile'} readOnly />
                      <span className="channel-lbl"><i className="fa-solid fa-wallet"></i> Mobile Banking (bKash/Nagad)</span>
                    </label>
                    <label className={`channel-option ${paymentChannel === 'card' ? 'active' : ''}`} onClick={() => setPaymentChannel('card')}>
                      <input type="radio" name="payment_channel" checked={paymentChannel === 'card'} readOnly />
                      <span className="channel-lbl"><i className="fa-regular fa-credit-card"></i> Card (Visa/Mastercard)</span>
                    </label>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-lg pulse-btn">Proceed to Secure Payment</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Preview Video Player Modal */}
      {isVideoOpen && (
        <div className="modal-overlay visible" id="videoModal" onClick={(e) => { if (e.target === e.currentTarget) setIsVideoOpen(false); }}>
          <div className="modal-card modal-video">
            <button className="modal-close" id="closeVideoModal" onClick={() => setIsVideoOpen(false)}><i className="fa-solid fa-xmark"></i></button>
            <div className="video-container-iframe">
              {/* If there's a YouTube link, we can render the iframe, or fallback to the mock player. 
                  Let's use the project's YouTube preview link from the page featured section: "https://www.youtube.com/embed/M9_c-aMeVkc"
              */}
              <iframe 
                title="Income Tax Course Video Outline" 
                src="https://www.youtube.com/embed/M9_c-aMeVkc?autoplay=1" 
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

export default AcademyLandingPage;
