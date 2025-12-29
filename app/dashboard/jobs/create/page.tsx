'use client';

import { useState } from 'react';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function CreateJob() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '', // Idéalement un éditeur WYSIWYG, mais un textarea simple pour commencer
        location: 'Antananarivo',
        department: 'Tech',
        contract_type: 'CDI',
        is_remote: false,
        status: 'published' // On publie direct pour tester
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/jobs', formData);
            router.push('/dashboard/jobs'); // Redirection vers la liste
        } catch (error) {
            console.error(error);
            alert("Erreur lors de la création de l'offre");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8 tracking-tight">NOUVELLE OFFRE</h1>
            
            <form onSubmit={handleSubmit} className="bg-black border border-gray-800 p-8 rounded-lg space-y-6">
                
                {/* Titre */}
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Titre du poste</label>
                    <input 
                        type="text" 
                        required
                        className="w-full bg-neutral-900 border border-gray-700 text-white p-3 rounded focus:border-red-600 outline-none"
                        placeholder="Ex: Développeur Laravel Senior"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Description</label>
                    <textarea 
                        required
                        rows={6}
                        className="w-full bg-neutral-900 border border-gray-700 text-white p-3 rounded focus:border-red-600 outline-none"
                        placeholder="Détaillez les missions et le profil recherché..."
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    {/* Contrat */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Type de contrat</label>
                        <select 
                            className="w-full bg-neutral-900 border border-gray-700 text-white p-3 rounded focus:border-red-600 outline-none"
                            value={formData.contract_type}
                            onChange={e => setFormData({...formData, contract_type: e.target.value})}
                        >
                            <option value="CDI">CDI</option>
                            <option value="CDD">CDD</option>
                            <option value="Stage">Stage</option>
                            <option value="Freelance">Freelance</option>
                        </select>
                    </div>

                    {/* Département */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Département</label>
                        <input 
                            type="text" 
                            className="w-full bg-neutral-900 border border-gray-700 text-white p-3 rounded focus:border-red-600 outline-none"
                            value={formData.department}
                            onChange={e => setFormData({...formData, department: e.target.value})}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    {/* Localisation */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Lieu</label>
                        <input 
                            type="text" 
                            className="w-full bg-neutral-900 border border-gray-700 text-white p-3 rounded focus:border-red-600 outline-none"
                            value={formData.location}
                            onChange={e => setFormData({...formData, location: e.target.value})}
                        />
                    </div>

                    {/* Remote */}
                    <div className="flex items-center pt-8">
                        <label className="flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="w-5 h-5 text-red-600 rounded focus:ring-red-600 bg-gray-700 border-gray-600"
                                checked={formData.is_remote}
                                onChange={e => setFormData({...formData, is_remote: e.target.checked})}
                            />
                            <span className="ml-3 text-sm font-medium text-gray-300">Télétravail possible ?</span>
                        </label>
                    </div>
                </div>

                <div className="pt-6 border-t border-gray-800 flex justify-end">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-red-600 text-white px-8 py-3 rounded font-bold uppercase hover:bg-red-700 transition"
                    >
                        {loading ? 'Publication...' : 'Publier l\'offre'}
                    </button>
                </div>

            </form>
        </div>
    );
}
