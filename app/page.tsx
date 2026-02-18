'use client'

import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Login() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser()
    if (data.user) router.push('/dashboard')
  }

  const signIn = async () => {
    setIsLoading(true)
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-0"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6">
        <div className="animate-fadeInUp">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fadeInUp">
              Smart Bookmark
            </h1>
            <p className="text-slate-300 text-lg mb-2 animate-slideIn" style={{ animationDelay: '0.1s' }}>
              Your intelligent bookmark manager
            </p>
            <p className="text-slate-400 text-sm animate-slideIn" style={{ animationDelay: '0.2s' }}>
              Save, organize, and access your favorite links faster than ever
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
            {[
              { icon: '⚡', title: 'Lightning Fast', desc: 'Instant access' },
              { icon: '🔒', title: 'Secure', desc: 'Your data protected' },
              { icon: '🌐', title: 'Sync', desc: 'Real-time updates' }
            ].map((feature, i) => (
              <div
                key={i}
                className="glass-effect rounded-lg p-4 text-center backdrop-blur-md border border-slate-600/30 hover:border-blue-400/50 transition-all duration-300 animate-scaleIn"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <div className="font-semibold text-sm text-white">{feature.title}</div>
                <div className="text-xs text-slate-400">{feature.desc}</div>
              </div>
            ))}
          </div>

          {/* Sign in button */}
          <div className="flex justify-center animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={signIn}
              disabled={isLoading}
              className="group relative px-8 py-4 font-semibold text-white rounded-lg btn-primary shadow-lg flex items-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {isLoading ? 'Signing in...' : 'Sign in with Google'}
            </button>
          </div>

          {/* Footer text */}
          <p className="text-center text-slate-400 text-xs mt-8 animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
            We use Google Sign-in to keep your bookmarks secure
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-0 {
          animation-delay: 0s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
