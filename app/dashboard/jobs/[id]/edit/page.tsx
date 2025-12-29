'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function EditJob({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // État du formulaire
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        contract_type: 'CDI',
        department: '',
        remote: false,
    });

    // 1. Charger les DONNÉES RÉELLES de l'offre au chargement
    useEffect(() => {
        api.get(`/jobs/${params.id}`)
            .then(res => {
                const job = res.data.data || res.data; // Adapter selon votre structure API
                setFormData({
                    title: job.title,
                    description: job.description,
                    location: job.location,
                    contract_type: job.contract_type,
                    department: job.department,
                    remote: Boolean(job.remote),
                });
                setLoading(false);
            })
            .catch(() => {
                toast.error("Offre introuvable");
                router.push('/dashboard/jobs');
            });
    }, [params.id, router]);

    // 2. Gérer la soumission (MISE À JOUR)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        const promise = api.put(`/jobs/${params.id}`, formData)
            .then(() => {
                router.push('/dashboard/jobs');
            });

        toast.promise(promise, {
            loading: 'Mise à jour en cours...',
            success: 'Offre modifiée avec succès !',
            error: 'Erreur lors de la modification.',
        }).finally(() => setSubmitting(false));
    };

    if (loading) return <div className="text-white text-center py-20">Chargement des données...</div>;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/dashboard/jobs" className="text-gray-400 hover:text-white transition">
                    <ArrowLeft size={24} />
                </Link>
                <h1 className="text-3xl font-bold text-white tracking-tight">MODIFIER L'OFFRE</h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-neutral-900 border border-gray-800 rounded-lg p-8 space-y-6 shadow-xl">
                
                {/* Titre */}
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Titre du poste</label>
                    <input 
                        type="text" 
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-red-600 focus:outline-none transition"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Description</label>
                    <textarea 
                        required
                        rows={6}
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-red-600 focus:outline-none transition"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    {/* Contrat */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Type de contrat</label>
                        <select 
                            value={formData.contract_type}
                            onChange={(e) => setFormData({...formData, contract_type: e.target.value})}
                            className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-red-600 focus:outline-none"
                        >
                            <option value="CDI">CDI</option>
                            <option value="CDD">CDD</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Stage">Stage</option>
                            <option value="Alternance">Alternance</option>
                        </select>
                    </div>

                    {/* Département */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Département</label>
                        <input 
                            type="text" 
                            value={formData.department}
                            onChange={(e) => setFormData({...formData, department: e.target.value})}
                            className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-red-600 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 items-end">
                    {/* Lieu */}
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Lieu</label>
                        <input 
                            type="text" 
                            required
                            value={formData.location}
                            onChange={(e) => setFormData({...formData, location: e.target.value})}
                            className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-red-600 focus:outline-none"
                        />
                    </div>

                    {/* Remote Checkbox */}
                    <div className="flex items-center gap-3 bg-black border border-gray-700 p-3 rounded h-[50px]">
                        <input 
                            type="checkbox" 
                            id="remote"
                            checked={formData.remote}
                            onChange={(e) => setFormData({...formData, remote: e.target.checked})}
                            className="w-5 h-5 accent-red-600 cursor-pointer"
                        />
                        <label htmlFor="remote" className="text-sm font-bold text-gray-300 cursor-pointer select-none">
                            Télétravail possible ?
                        </label>
                    </div>
                </div>

                {/* Bouton Submit */}
                <div className="pt-4 border-t border-gray-800 flex justify-end">
                    <button 
                        type="submit" 
                        disabled={submitting}
                        className="bg-white text-black px-8 py-3 rounded font-bold uppercase hover:bg-gray-200 transition flex items-center gap-2 disabled:opacity-50"
                    >
                        {submitting ? 'Sauvegarde...' : (
                            <>
                                <Save size={18} /> Sauvegarder les modifications
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
