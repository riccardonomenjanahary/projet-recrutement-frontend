'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';
import Cookies from 'js-cookie';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get('token');
    setIsAuthenticated(!!token);

    api.get('/jobs')
      .then(response => {
        setJobs(response.data.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur de chargement", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans">
      
      {/* --- HEADER --- */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800 bg-black">
        <div className="text-2xl font-bold tracking-tighter text-white">
          TALENT<span className="text-red-600">FLOW</span>
        </div>
        <div>
          {isAuthenticated ? (
             <Link href="/dashboard" className="text-red-500 font-medium hover:text-red-400 transition">
               Accéder à mon Espace
             </Link>
          ) : (
            <span className="text-gray-500 text-sm tracking-wide">PORTAIL CARRIÈRE UN-IT</span>
          )}
        </div>
      </nav>

      {/* --- HERO SECTION (Split Screen) --- */}
      <section className="flex flex-col md:flex-row min-h-[600px]">
        
        {/* Partie Gauche : Annonce */}
        <div className="md:w-3/5 bg-neutral-900 p-16 flex flex-col justify-center relative overflow-hidden border-r border-gray-800">
          {/* Effet lumineux rouge discret */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 opacity-5 blur-[100px] rounded-full -ml-20 -mt-20 pointer-events-none"></div>
          
          <div className="relative z-10">
            <h1 className="text-6xl font-black mb-8 leading-tight tracking-tight">
              CONSTRUISEZ <br/> L'AVENIR AVEC <span className="text-red-600">UN-IT</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed font-light">
              Nous recherchons des talents passionnés pour révolutionner la mobilité de demain. 
              Rejoignez l'élite.
            </p>
            <div>
               <a href="#offres" className="inline-block border border-white text-white px-8 py-3 rounded-none font-bold hover:bg-white hover:text-black transition duration-300 uppercase tracking-widest text-sm">
                 Voir les offres
               </a>
            </div>
          </div>
        </div>

        {/* Partie Droite : Actions */}
        <div className="md:w-2/5 bg-black p-16 flex flex-col justify-center items-center relative">
          {!isAuthenticated ? (
            <div className="w-full max-w-sm text-center">
              <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">ESPACE CANDIDAT</h2>
              <p className="text-gray-500 mb-10 text-sm">Identifiez-vous pour postuler</p>
              
              <div className="space-y-4">
                <Link 
                  href="/login" 
                  className="block w-full bg-red-600 text-white font-bold py-4 px-6 rounded-none shadow-lg shadow-red-900/20 hover:bg-red-700 transition duration-300 uppercase tracking-wider"
                >
                  Se connecter
                </Link>
                
                <div className="relative flex py-4 items-center">
                    <div className="flex-grow border-t border-gray-800"></div>
                    <span className="flex-shrink mx-4 text-gray-600 text-xs uppercase">ou</span>
                    <div className="flex-grow border-t border-gray-800"></div>
                </div>
                
                <Link 
                  href="/register" 
                  className="block w-full bg-transparent text-gray-300 font-bold py-4 px-6 rounded-none border border-gray-700 hover:border-red-600 hover:text-red-500 transition duration-300 uppercase tracking-wider"
                >
                  Créer un compte
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Content de vous revoir</h2>
              <Link 
                href="/dashboard" 
                className="inline-block bg-red-600 text-white font-bold py-3 px-8 rounded-none shadow hover:bg-red-700 transition uppercase tracking-wider"
              >
                Tableau de Bord
              </Link>
            </div>
          )}
        </div>

      </section>

      {/* --- LISTE DES OFFRES --- */}
      <main id="offres" className="flex-grow bg-neutral-950 py-20 px-8 border-t border-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12 border-b border-gray-800 pb-6">
            <h2 className="text-3xl font-bold text-white tracking-tight">DERNIÈRES OPPORTUNITÉS</h2>
            <span className="bg-red-900/30 text-red-500 text-xs font-bold px-3 py-1 border border-red-900/50">
              {jobs.length} POSTES OUVERTS
            </span>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mx-auto"></div>
              <p className="mt-6 text-gray-500 text-sm uppercase tracking-widest">Chargement...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="bg-neutral-900 border border-gray-800 p-16 text-center">
              <div className="text-6xl mb-6 opacity-20">📂</div>
              <h3 className="text-xl font-bold text-white mb-2">AUCUNE OFFRE DISPONIBLE</h3>
              <p className="text-gray-500 text-sm">Revenez plus tard pour de nouvelles opportunités.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {jobs.map(job => (
                <div key={job.id} className="group bg-neutral-900 p-8 hover:bg-neutral-800 transition duration-300 border border-gray-800 flex flex-col md:flex-row md:items-center justify-between">
                  <div className="mb-6 md:mb-0">
                    <h3 className="text-2xl font-bold text-white group-hover:text-red-500 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400 font-medium">
                      <span className="uppercase tracking-wide">{job.department}</span>
                      <span className="text-gray-600">|</span>
                      <span className="uppercase tracking-wide">{job.contract_type}</span>
                      <span className="text-gray-600">|</span>
                      <span className="uppercase tracking-wide">📍 {job.location}</span>
                      {job.is_remote && (
                        <span className="text-red-400 ml-2 text-xs border border-red-900/50 px-2 py-0.5 bg-red-900/10">REMOTE</span>
                      )}
                    </div>
                  </div>
                  <Link 
                    href={`/jobs/${job.id}`}
                    className="inline-flex items-center justify-center border border-gray-700 text-gray-300 px-8 py-3 font-bold text-sm uppercase hover:border-red-600 hover:text-red-500 hover:bg-red-900/10 transition duration-300"
                  >
                    Voir l'offre
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-black border-t border-gray-900 py-10 text-center text-gray-600 text-xs uppercase tracking-widest">
        © 2025 UN-IT Mobility. Tous droits réservés.
      </footer>
    </div>
  );
}
