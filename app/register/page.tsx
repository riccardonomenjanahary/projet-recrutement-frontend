'use client';

import { useState } from 'react';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });
    const [error, setError] = useState('');
    const router = useRouter();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post('/register', formData);
            Cookies.set('token', response.data.access_token);
            router.push('/dashboard'); // Redirection vers le dashboard après inscription
        } catch (err) {
            if (err.response && err.response.data.errors) {
                const firstError = Object.values(err.response.data.errors)[0][0];
                setError(firstError);
            } else {
                setError('Une erreur est survenue lors de l\'inscription');
            }
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4 font-sans text-gray-100">
            <div className="w-full max-w-md bg-neutral-900 p-8 rounded-lg shadow-lg border border-gray-800">
                <div className="text-center mb-8">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                        TALENT<span className="text-red-600">FLOW</span>
                    </Link>
                    <h2 className="mt-4 text-xl font-bold text-gray-300">Espace Candidat</h2>
                </div>
                
                {error && (
                    <div className="bg-red-900/20 border border-red-900 text-red-500 px-4 py-3 rounded mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Nom Complet */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Nom Complet</label>
                        <input 
                            name="name"
                            type="text" 
                            required
                            className="block w-full rounded bg-black border border-gray-700 text-white p-3 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Email</label>
                        <input 
                            name="email"
                            type="email" 
                            required
                            className="block w-full rounded bg-black border border-gray-700 text-white p-3 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Mot de passe */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Mot de passe</label>
                        <input 
                            name="password"
                            type="password" 
                            required
                            className="block w-full rounded bg-black border border-gray-700 text-white p-3 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Confirmation Mot de passe */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">Confirmer le mot de passe</label>
                        <input 
                            name="password_confirmation"
                            type="password" 
                            required
                            className="block w-full rounded bg-black border border-gray-700 text-white p-3 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded hover:bg-red-700 transition uppercase tracking-wider mt-4"
                    >
                        S'inscrire
                    </button>
                </form>

                <div className="mt-6 text-center pt-6 border-t border-gray-800">
                    <Link href="/login" className="text-sm text-gray-400 hover:text-white transition">
                        Déjà un compte ? <span className="text-red-500 font-bold">Se connecter</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
