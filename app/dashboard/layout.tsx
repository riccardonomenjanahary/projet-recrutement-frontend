'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import api from '@/lib/axios';
import Cookies from 'js-cookie';
import toast, { Toaster } from 'react-hot-toast';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    api
      .get('/me')
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        router.push('/login');
      });
  }, [router]);

  const handleLogout = () => {
    toast.promise(
      api.post('/logout').then(() => {
        Cookies.remove('token');
        router.push('/login');
      }),
      {
        loading: 'Déconnexion...',
        success: 'Déconnecté avec succès.',
        error: 'Impossible de se déconnecter.',
      }
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Chargement...
      </div>
    );
  }

  const isRecruiter = user?.roles?.some((r: any) => r.name === 'recruiter' || r.name === 'admin');
  const roleLabel = isRecruiter ? 'RECRUTEUR' : 'CANDIDAT';

  return (
    <div className="min-h-screen flex bg-neutral-900 text-gray-100 font-sans">
      {/* TOASTER GLOBAL DU DASHBOARD */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0a0a0a',
            color: '#e5e7eb',
            border: '1px solid #1f2937',
          },
        }}
      />

      {/* --- SIDEBAR GAUCHE --- */}
      <aside className="w-64 bg-black border-r border-gray-800 flex flex-col fixed h-full">
        <div className="p-6 border-b border-gray-800">
          <Link href="/" className="text-xl font-bold tracking-tighter text-white block">
            TALENT<span className="text-red-600">FLOW</span>
          </Link>

          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-red-500 font-bold border border-gray-700">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-white truncate w-32">{user?.name}</p>
              <span className="text-xs text-red-500 font-bold border border-red-900/50 bg-red-900/10 px-1.5 py-0.5 rounded">
                {roleLabel}
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 mt-4">
            Menu
          </p>

          <Link
            href="/dashboard"
            className={`block px-4 py-3 text-sm font-bold rounded-md transition ${
              pathname === '/dashboard'
                ? 'bg-red-600 text-white'
                : 'text-gray-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            Vue d'ensemble
          </Link>

          {isRecruiter ? (
            <>
              <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Gestion
              </p>

              <Link
                href="/dashboard/jobs"
                className={`block px-4 py-3 text-sm font-bold rounded-md transition ${
                  pathname.includes('/jobs')
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                Offres d'emploi
              </Link>

              <Link
                href="/dashboard/applications"
                className={`block px-4 py-3 text-sm font-bold rounded-md transition ${
                  pathname.includes('/applications')
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                Candidatures (ATS)
              </Link>
            </>
          ) : (
            <>
              <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Espace Perso
              </p>

              <Link
                href="/dashboard/my-applications"
                className={`block px-4 py-3 text-sm font-bold rounded-md transition ${
                  pathname.includes('/my-applications')
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                Mes Candidatures
              </Link>

              <Link
                href="/dashboard/profile"
                className={`block px-4 py-3 text-sm font-bold rounded-md transition ${
                  pathname.includes('/profile')
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                Mon Profil / CV
              </Link>
            </>
          )}

          <div className="mt-8 border-t border-gray-800 pt-4">
            <Link
              href="/"
              className="block px-4 py-3 text-sm font-bold text-gray-400 hover:text-white transition"
            >
              Retour au site
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-red-500 hover:text-red-400 font-bold transition flex items-center gap-2"
          >
            <span>🚪</span> Déconnexion
          </button>
        </div>
      </aside>

      {/* --- CONTENU PRINCIPAL --- */}
      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}
