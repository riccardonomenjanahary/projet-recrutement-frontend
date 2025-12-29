'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';
import { ArrowLeft, MapPin, Briefcase, Building } from 'lucide-react';

export default function JobDetails({ params }: { params: { id: string } }) {
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/jobs/${params.id}`)
            .then(res => {
                setJob(res.data.data || res.data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, [params.id]);

    if (loading) return <div className="text-white text-center py-20">Chargement...</div>;
    if (!job) return <div className="text-white text-center py-20">Offre introuvable.</div>;

    return (
        <div className="min-h-screen bg-black text-gray-200 p-8">
            <div className="max-w-4xl mx-auto">
                <Link href="/dashboard/jobs" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition">
                    <ArrowLeft size={20} /> Retour aux offres
                </Link>

                <div className="bg-neutral-900 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 border-b border-gray-800 pb-8">
                        <div>
                            <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">{job.title}</h1>
                            <div className="flex flex-wrap gap-4 text-sm font-bold uppercase text-gray-400">
                                {job.department && (
                                    <span className="flex items-center gap-2 text-red-500">
                                        <Building size={16} /> {job.department}
                                    </span>
                                )}
                                <span className="flex items-center gap-2">
                                    <Briefcase size={16} /> {job.contract_type}
                                </span>
                                <span className="flex items-center gap-2">
                                    <MapPin size={16} /> {job.location}
                                </span>
                            </div>
                        </div>
                        
                        {/* Bouton Postuler (Factice pour l'instant) */}
                        <button className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase hover:bg-gray-200 transition transform hover:scale-105">
                            Postuler maintenant
                        </button>
                    </div>

                    <div className="prose prose-invert max-w-none text-gray-300">
                        <h3 className="text-xl font-bold text-white mb-4">Description du poste</h3>
                        <div className="whitespace-pre-line leading-relaxed">
                            {job.description}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
