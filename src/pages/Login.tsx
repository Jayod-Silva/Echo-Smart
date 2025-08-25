import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { FcGoogle } from "react-icons/fc";
import { LuMail, LuLock } from "react-icons/lu";
import { FiEye, FiEyeOff } from 'react-icons/fi';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const successMsg = (location.state as { success?: string })?.success;

  useEffect(() => {
    if (successMsg) {
      setMessage(successMsg);
    }
  }, [successMsg]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        return;
      }

      if (!data.user) {
        setError('User not found');
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profileError || !profile) {
        setError('Could not fetch user role');
        return;
      }

      setTimeout(() => {
        switch (profile.role) {
          case 'admin':
            navigate('/admin');
            break;
          case 'branch_manager':
            navigate('/branch-manager');
            break;
          case 'worker':
            navigate('/worker');
            break;
          default:
            navigate('/');
        }
      }, 1000);
    } catch (err) {
      setError('Something went wrong during login');
      console.error(err);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
      if (error) throw error;
    } catch (error) {
      alert('Google login failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  return (
    <div className="login-page flex min-h-screen">
      {/* Left side form */}
      <div className="login-left flex-1 flex items-center justify-center bg-white px-6 py-12">
        <div className="login-box w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Welcome back!</h2>
          <p className="signup-hint mb-6 text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="sign-up-link text-green-600 underline">
              Sign up
            </Link>
          </p>

          {message && <p className="mb-4 text-green-600">{message}</p>}
          {error && <p className="mb-4 text-red-500">{error}</p>}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="input-group relative">
              <label className="block mb-1 font-medium text-gray-700">Email</label>
              <div className="input-with-icon relative">
                <LuMail className="input-icon absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-4/5 pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div className="input-group relative">
              <label className="block mb-1 font-medium text-gray-700">Password</label>
              <div className="input-with-icon relative">
                <LuLock className="input-icon absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-4/5 pl-10 pr-10 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute left-[73%] top-1/2 -translate-y-1/2 text-gray-500 focus:outline-none"
                  tabIndex={-1}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-btn w-4/5 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Log in
            </button>

            {/* Aligned divider + Google login */}
            <div className="w-4/5 mx-auto ml-0 ">
              <div className="or-divider my-4 text-center text-gray-400">
                ―――― Or Continue With ――――
              </div>

              <div className="oauth-buttons flex justify-center">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full bg-slate-700 text-white oauth-btn google flex items-center justify-center gap-2 px-4 py-2 border rounded-md hover:bg-gray-600 transition"
                >
                  <FcGoogle className="outh-icon" size={20} />
                  Continue Using Google Account
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Right side image + text */}
      <div className="login-right hidden lg:flex flex-1 relative ">
        <img
          src="./src/assets/login-img.jpg"
          alt="Login Illustration"
          className="login-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-3xl font-semibold text-white mb-4">
            Welcome back! Please Log in to your account
          </h2>
          <p className="text-white text-lg max-w-md">
            Log in to manage your bookings, explore new features, and plan unforgettable experiences seamlessly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
