import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Mail, Lock, User as UserIcon, Smartphone, Eye, EyeOff } from 'lucide-react';
import { auth, googleProvider } from '../../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  updateProfile,
  sendPasswordResetEmail,
  getRedirectResult
} from 'firebase/auth';

// Make Firebase error messages user-friendly
const getFriendlyError = (code: string): string => {
  switch (code) {
    case 'auth/user-not-found': return 'No account found with this email.';
    case 'auth/wrong-password': return 'Incorrect password. Try again.';
    case 'auth/invalid-credential': return 'Invalid email or password.';
    case 'auth/email-already-in-use': return 'An account already exists with this email.';
    case 'auth/weak-password': return 'Password must be at least 6 characters.';
    case 'auth/invalid-email': return 'Please enter a valid email address.';
    case 'auth/too-many-requests': return 'Too many attempts. Please try again later.';
    case 'auth/popup-closed-by-user': return 'Google sign-in was cancelled.';
    case 'auth/network-request-failed': return 'Network error. Check your connection.';
    case 'auth/operation-not-allowed': return 'Google Sign-In is DISABLED in Firebase Console. Please enable it.';
    default: return `Error: ${code}`;
  }
};

export const LoginPage: React.FC = () => {
  const { setActiveTab } = useApp();
  
  const [isLogin, setIsLogin] = useState(true);
  
  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle redirect result if user comes back from Google redirect
  useEffect(() => {
    if (!auth) return;
    
    const checkRedirect = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          setActiveTab('home');
        }
      } catch (err: any) {
        setErrorMsg(getFriendlyError(err.code || ''));
      }
    };
    checkRedirect();
  }, [auth, setActiveTab]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    if (!auth) {
      setErrorMsg('Firebase is not configured. Please contact admin.');
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin) {
        if (email && password) {
          await signInWithEmailAndPassword(auth, email, password);
          setActiveTab('home');
        }
      } else {
        if (!firstName.trim()) {
          setErrorMsg('Please enter your first name.');
          setIsLoading(false);
          return;
        }
        if (password.length < 6) {
          setErrorMsg('Password must be at least 6 characters.');
          setIsLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          setErrorMsg('Passwords do not match.');
          setIsLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: `${firstName} ${lastName}`.trim()
        });
        setActiveTab('home');
      }
    } catch (err: any) {
      setErrorMsg(getFriendlyError(err.code));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);
    
    if (!auth || !googleProvider) {
      setErrorMsg('Firebase is not configured. Please contact admin.');
      setIsLoading(false);
      return;
    }

    try {
      await signInWithPopup(auth, googleProvider);
      setActiveTab('home');
    } catch (err: any) {
      if (
        err.code === 'auth/popup-blocked' || 
        err.code === 'auth/popup-closed-by-user' || 
        err.code === 'auth/unauthorized-domain'
      ) {
        import('firebase/auth').then(({ signInWithRedirect }) => {
          signInWithRedirect(auth!, googleProvider).catch((redirectErr) => {
             setErrorMsg(getFriendlyError(redirectErr.code));
          });
        });
      } else {
        setErrorMsg(getFriendlyError(err.code));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!auth) {
      setErrorMsg('Firebase is not configured.');
      return;
    }
    if (!email) {
      setErrorMsg('Please enter your email address first.');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccessMsg('Password reset email sent! Check your inbox.');
    } catch (err: any) {
      setErrorMsg(getFriendlyError(err.code));
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setActiveTab('home');
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white dark:bg-zinc-950 flex flex-col md:items-center md:justify-center overflow-y-auto">
      
      {/* Desktop Container */}
      <div className="flex-1 w-full flex flex-col md:max-w-md md:bg-white md:dark:bg-zinc-900 md:shadow-2xl md:rounded-3xl md:h-auto md:max-h-[95vh] md:overflow-y-auto relative">
        
        {/* Header with Background Arc (using brand color) */}
        <div className="relative pt-6 pb-12 overflow-hidden bg-[#1B6B4F]">
          {/* Top nav */}
          <div className="relative z-10 flex items-center justify-between px-4 mb-6">
            <button 
              onClick={handleClose}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center transition-colors hover:bg-white/30"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-xl font-extrabold text-white tracking-wide">
              {isLogin ? 'Log In' : 'Sign Up'}
            </h1>
            <div className="w-10 h-10" /> {/* Spacer for centering */}
          </div>
          
          {/* Logo icon */}
          <div className="relative z-10 flex justify-center mt-2">
             <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg transform rotate-3">
                <span className="text-4xl">🍃</span>
             </div>
          </div>
          
          {/* Curved bottom edge */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-white dark:bg-zinc-950 rounded-t-[3rem]" />
        </div>

        {/* Content Area */}
        <div className="px-6 flex-1 flex flex-col pb-8 bg-white dark:bg-zinc-950 -mt-2">
          
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            
            {!isLogin && (
              <>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider ml-1">First Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-[#1B6B4F] dark:focus:border-[#1B6B4F] transition-colors"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Last Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-[#1B6B4F] dark:focus:border-[#1B6B4F] transition-colors"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="johndoe@xyz.com"
                  className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-[#1B6B4F] dark:focus:border-[#1B6B4F] transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-11 pr-12 py-3.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-[#1B6B4F] dark:focus:border-[#1B6B4F] transition-colors tracking-widest"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-[#1B6B4F] dark:focus:border-[#1B6B4F] transition-colors tracking-widest"
                    required
                    minLength={6}
                  />
                </div>
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded text-[#1B6B4F] focus:ring-[#1B6B4F] accent-[#1B6B4F]" />
                  <span className="text-[12px] font-semibold text-zinc-500">Remember me</span>
                </label>
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-[12px] font-bold text-[#1B6B4F] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 text-[13px] font-semibold px-4 py-3 rounded-xl">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="bg-[#EDF7F3] dark:bg-[#1B6B4F]/10 border border-[#1B6B4F]/20 text-[#1B6B4F] text-[13px] font-semibold px-4 py-3 rounded-xl">
                {successMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#1B6B4F] text-white font-extrabold text-[15px] py-4 rounded-2xl mt-2 hover:bg-[#124A37] transition-colors shadow-lg shadow-[#1B6B4F]/20 active:scale-[0.98] disabled:opacity-70"
            >
              {isLoading ? 'Processing...' : (isLogin ? 'Log In' : 'Sign Up')}
            </button>
          </form>

          {isLogin && (
            <div className="mt-8 mb-6">
              <div className="relative flex items-center justify-center mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
                </div>
                <span className="relative bg-white dark:bg-zinc-950 px-4 text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Or Sign In with
                </span>
              </div>
              
              <div className="flex flex-col gap-3">
                <button 
                  type="button" 
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors disabled:opacity-70"
                >
                  <span className="text-lg">🌍</span>
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">Sign in with Google</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => setErrorMsg('Mobile sign-in coming soon!')}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors disabled:opacity-70"
                >
                  <Smartphone className="w-5 h-5 text-zinc-700 dark:text-zinc-200" />
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200">Sign in with Mobile Number</span>
                </button>
              </div>
            </div>
          )}

          <div className="mt-auto pt-6 text-center">
            <p className="text-[13px] text-zinc-500 font-semibold">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={switchMode}
                className="font-bold text-[#1B6B4F] hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
