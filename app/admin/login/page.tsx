import React from 'react';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import { loginAction } from '@/actions';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <img
            src="/logo.png"
            alt="Gaharwar Global"
            className="w-16 h-16 object-contain mx-auto mb-4"
          />
          <h1 className="text-2xl font-black text-white tracking-tight">
            Admin CMS Login
          </h1>
          <p className="text-xs text-slate-400">
            Sign in to manage pages, sections, services, and live inquiries.
          </p>
        </div>

        <form action={loginAction} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Admin Email
            </label>
            <input
              name="email"
              type="email"
              required
              defaultValue="admin@gaharwarglobal.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              defaultValue="admin123"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs text-blue-400">
            Default credentials pre-filled: <strong>admin@gaharwarglobal.com</strong> / <strong>admin123</strong>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2"
          >
            <Lock size={16} /> Sign In to Admin Panel
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs text-slate-500 hover:text-slate-300 transition"
          >
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
