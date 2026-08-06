"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

function LoginForm() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Tab control: 'login' or 'register'
  const [activeTab, setActiveTab] = useState("login");
  
  // Input fields state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  
  // Validation feedback
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  // Read query params for initial tab select and pre-fill fields (cross-origin support)
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "register") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("register");
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("login");
    }

    const queryName = searchParams.get("name");
    const queryEmail = searchParams.get("email");
    const queryPhone = searchParams.get("phone");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (queryName) setName(queryName);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (queryEmail) setEmail(queryEmail);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (queryPhone) setPhone(queryPhone);
  }, [searchParams]);

  // Fallback: Pre-fill form from same-origin sessionStorage data
  useEffect(() => {
    const storedName  = sessionStorage.getItem('lms_enroll_name');
    const storedEmail = sessionStorage.getItem('lms_enroll_email');
    const storedPhone = sessionStorage.getItem('lms_enroll_phone');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedName)  { setName(storedName);   sessionStorage.removeItem('lms_enroll_name'); }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedEmail) { setEmail(storedEmail);  sessionStorage.removeItem('lms_enroll_email'); }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedPhone) { setPhone(storedPhone);  sessionStorage.removeItem('lms_enroll_phone'); }
  }, []);

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  // Form submission handler
  const handleAuthAction = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg("");
    setBtnLoading(true);

    try {
      if (activeTab === "login") {
        // Log in user using Firebase Auth
        await signInWithEmailAndPassword(auth, email, password);
        setStatusMsg("Login successful! Redirecting...");
        setTimeout(() => router.push("/dashboard"), 800);
      } else {
        // Register user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;

        // Set Auth profile displayName
        await updateProfile(firebaseUser, { displayName: name });

        // Save default student profile details in Firestore users collection
        await setDoc(doc(db, "users", firebaseUser.uid), {
          uid: firebaseUser.uid,
          name: name,
          email: email,
          phone: phone,
          role: "student",
          enrolledCourses: ["personal-tax-recorded"], // Auto-enroll in the tax course for testing sandbox
          createdAt: new Date().toISOString(),
        });

        setStatusMsg("Registration successful! Redirecting to dashboard...");
        setTimeout(() => router.push("/dashboard"), 800);
      }
    } catch (error) {
      console.error("Auth action error:", error);
      if (error.code === "auth/email-already-in-use") {
        setErrorMsg("This email address is already registered.");
      } else if (error.code === "auth/weak-password") {
        setErrorMsg("Password must be at least 6 characters long.");
      } else if (error.code === "auth/invalid-credential") {
        setErrorMsg("Invalid email or password credentials. Please verify details.");
      } else {
        setErrorMsg(error.message || "Authentication failed. Please try again.");
      }
    } finally {
      setBtnLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg("");
    setStatusMsg("");
    setBtnLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const firebaseUser = userCredential.user;

      // Save user details to firestore
      await setDoc(doc(db, "users", firebaseUser.uid), {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || "Google Student",
        email: firebaseUser.email,
        phone: firebaseUser.phoneNumber || "",
        role: "student",
        enrolledCourses: ["personal-tax-recorded"], // Auto-enroll in the tax course for testing sandbox
        lastLoginAt: new Date().toISOString(),
      }, { merge: true });

      setStatusMsg("Google Sign-In successful! Redirecting...");
      setTimeout(() => router.push("/dashboard"), 800);
    } catch (error) {
      console.error("Google Auth error:", error);
      setErrorMsg(error.message || "Google Authentication failed.");
    } finally {
      setBtnLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-400 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm font-semibold text-slate-400">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 relative">
        {/* Background ambient orbs */}
        <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-700/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">

          {/* Tabs Selector */}
          <div className="flex border-b border-white/10 bg-white/3">
            <button
              onClick={() => { setActiveTab("login"); setErrorMsg(""); }}
              className={`flex-1 py-4 text-center text-sm font-bold border-b-2 transition ${
                activeTab === "login"
                  ? "border-blue-400 text-blue-300 bg-white/5"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setActiveTab("register"); setErrorMsg(""); }}
              className={`flex-1 py-4 text-center text-sm font-bold border-b-2 transition ${
                activeTab === "register"
                  ? "border-blue-400 text-blue-300 bg-white/5"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-white">
                {activeTab === "login" ? "Welcome Back" : "Start Learning Today"}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {activeTab === "login"
                  ? "Access your registered courses and templates."
                  : "Register to submit returns and earn academy badges."}
              </p>
            </div>

            {/* Notifications */}
            {errorMsg && (
              <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-xs font-semibold text-red-300 flex items-start gap-2">
                <span>⚠</span>
                <span>{errorMsg}</span>
              </div>
            )}
            {statusMsg && (
              <div className="mb-4 rounded-lg bg-blue-500/10 border border-blue-500/30 p-3 text-xs font-semibold text-blue-300 flex items-start gap-2">
                <span>✓</span>
                <span>{statusMsg}</span>
              </div>
            )}

            <form onSubmit={handleAuthAction} className="flex flex-col gap-4">
              {activeTab === "register" && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-300">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Karim Siddique"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-lg border border-white/15 bg-white/8 text-white placeholder:text-slate-500 p-3 text-sm outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 transition"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-300">Mobile Number (For access alerts)</label>
                    <input
                      type="tel"
                      placeholder="e.g. 017XXXXXXXX"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-lg border border-white/15 bg-white/8 text-white placeholder:text-slate-500 p-3 text-sm outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 transition"
                    />
                  </div>
                </>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-300">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. student@domain.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-lg border border-white/15 bg-white/8 text-white placeholder:text-slate-500 p-3 text-sm outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-300">Password</label>
                <input
                  type="password"
                  placeholder="Enter secure password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-lg border border-white/15 bg-white/8 text-white placeholder:text-slate-500 p-3 text-sm outline-none focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/20 transition"
                />
              </div>

              <button
                type="submit"
                disabled={btnLoading}
                className="mt-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 py-3.5 text-sm font-black text-white hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {btnLoading && <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>}
                <span>{activeTab === "login" ? "Sign In to Portal" : "Create My Student Account"}</span>
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink mx-4 text-slate-500 text-[10px] font-bold uppercase tracking-wider">Or continue with</span>
                <div className="flex-grow border-t border-white/10"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={btnLoading}
                className="w-full flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/8 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/12 hover:border-white/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.53 14.98 1 12 1 7.35 1 3.37 3.68 1.4 7.62l3.85 2.99C6.18 7.35 8.87 5.04 12 5.04z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.28 1.48-1.12 2.73-2.38 3.58l3.69 2.86c2.16-1.99 3.42-4.92 3.42-8.59z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.25 14.39c-.25-.76-.39-1.57-.39-2.41s.14-1.65.39-2.41L1.4 6.58C.5 8.39 0 10.14 0 12s.5 3.61 1.4 5.42l3.85-3.03z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.69-2.86c-1.1.74-2.5 1.18-4.27 1.18-3.13 0-5.82-2.31-6.75-5.57l-3.85 3.03C3.37 20.32 7.35 23 12 23z"
                  />
                </svg>
                <span>Google</span>
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-400 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm font-semibold text-slate-400 font-sans">Loading login portal...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
