'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';
import { Eye, Trash2, Pencil, Plus, MapPin, Briefcase, Building, AlertTriangle, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MyJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = () => {
        api.get('/jobs') 
            .then(res => {
                setJobs(res.data.data);
                setLoading(false);
            })
            .catch(() => toast.error("Impossible de charger les offres"));
    };

    const confirmDelete = async () => {
        if (!deleteId) return;

        toast.promise(
            api.delete(`/jobs/${deleteId}`).then(() => {
                loadJobs();
                setDeleteId(null);
            }),
            {
                loading: 'Suppression...',
                success: 'Offre supprimée !',
                error: 'Erreur lors de la suppression.',
            }
        );
    };

    return (
        <div className="relative">
            {/* MODALE SUPPRESSION */}
            {deleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-neutral-900 border border-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex flex-col items-center text-center">
                            <div className="bg-red-500/10 p-4 rounded-full mb-4 text-red-500">
                                <AlertTriangle size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Supprimer cette offre ?</h3>
                            <p className="text-gray-400 mb-6 text-sm">
                                Cette action est irréversible. Toutes les candidatures associées seront perdues.
                            </p>
                            <div className="flex gap-3 w-full">
                                <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2 rounded-lg font-bold text-gray-300 bg-neutral-800 hover:bg-neutral-700">Annuler</button>
                                <button onClick={confirmDelete} className="flex-1 px-4 py-2 rounded-lg font-bold text-white bg-red-600 hover:bg-red-700">Supprimer</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white tracking-tight">OFFRES PUBLIÉES</h1>
                <Link href="/dashboard/jobs/create" className="bg-red-600 text-white px-6 py-2 rounded font-bold uppercase hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-900/20">
                    <Plus size={20} /> Nouvelle Offre
                </Link>
            </div>

            {loading ? (
                <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div></div>
            ) : jobs.length === 0 ? (
                <div className="bg-neutral-900 border border-gray-800 p-12 text-center rounded text-gray-400">📭 Aucune offre publiée.</div>
            ) : (
                <div className="bg-neutral-900 border border-gray-800 rounded-lg overflow-hidden shadow-xl">
                    <table className="w-full text-left text-gray-300">
                        <thead className="bg-black text-xs uppercase font-bold text-gray-500 tracking-wider">
                            <tr>
                                <th className="p-5">Détails de l'offre</th>
                                <th className="p-5 text-center">Candidats</th>
                                <th className="p-5 text-right">Date</th>
                                <th className="p-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {jobs.map(job => (
                                <tr key={job.id} className="hover:bg-neutral-800/50 transition group">
                                    <td className="p-5">
                                        <div className="font-bold text-white text-lg mb-2 group-hover:text-red-500 transition-colors">{job.title}</div>
                                        <div className="flex flex-wrap gap-3 text-xs text-gray-500 uppercase font-bold tracking-wide">
                                            {job.department && <span className="flex items-center gap-1.5 text-red-400 bg-red-900/10 px-2 py-1 rounded"><Building size={12} /> {job.department}</span>}
                                            <span className="flex items-center gap-1.5 bg-neutral-800 px-2 py-1 rounded"><Briefcase size={12} /> {job.contract_type || 'N/A'}</span>
                                            <span className="flex items-center gap-1.5 bg-neutral-800 px-2 py-1 rounded"><MapPin size={12} /> {job.location || 'N/A'}</span>
                                        </div>
                                    </td>
                                    <td className="p-5 text-center">
                                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-900/20 text-blue-400 font-bold border border-blue-900/50 text-sm">
                                            {job.applications_count || 0}
                                        </span>
                                    </td>
                                    <td className="p-5 text-right text-sm text-gray-500 font-mono">{new Date(job.created_at).toLocaleDateString()}</td>
                                    <td className="p-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link href={`/jobs/${job.id}`} className="p-2 text-gray-400 hover:text-white hover:bg-neutral-700 rounded-lg transition" title="Voir">
                                                <Eye size={18} />
                                            </Link>
                                            
                                            {/* ✅ BOUTON ÉDITER AJOUTÉ ICI */}
                                            <Link href={`/dashboard/jobs/${job.id}/edit`} className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-900/10 rounded-lg transition" title="Éditer">
                                                <Pencil size={18} />
                                            </Link>

                                            <button onClick={() => setDeleteId(job.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-900/10 rounded-lg transition" title="Supprimer">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
