'use client';

import { useState } from 'react';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // 1. Appel API Login
            const response = await api.post('/login', { email, password });
            
            // 2. Stocker le token
            Cookies.set('token', response.data.access_token);
            
            // 3. Rediriger selon le rôle (Recruteur -> Dashboard, Candidat -> Accueil)
            // Pour l'instant, on redirige tout le monde vers l'accueil
            router.push('/');
            
        } catch (err) {
            setError('Email ou mot de passe incorrect');
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-center mb-6 text-blue-900">Connexion Talent-Flow</h1>
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input 
                            type="email" 
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
                        <input 
                            type="password" 
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium"
                    >
                        Se connecter
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <a href="/register" className="text-sm text-blue-600 hover:underline">
                        Pas encore de compte ? S'inscrire
                    </a>
                </div>
            </div>
        </div>
    );
}
