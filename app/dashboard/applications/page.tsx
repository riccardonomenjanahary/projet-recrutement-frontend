'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';

export default function ATS() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // On récupère toutes les candidatures pour les offres du recruteur
        // Note: Il faudra peut-être ajuster l'API pour filtrer "mes" offres
        api.get('/applications') 
            .then(res => {
                setApplications(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8 tracking-tight">SUIVI DES CANDIDATURES</h1>

            {loading ? (
                <p className="text-white">Chargement...</p>
            ) : applications.length === 0 ? (
                <div className="bg-neutral-900 border border-gray-800 p-12 text-center rounded text-gray-400">
                    Aucune candidature reçue pour le moment.
                </div>
            ) : (
                <div className="grid gap-4">
                    {/* Liste simple pour commencer, le Kanban viendra après */}
                    {applications.map((app: any) => (
                        <div key={app.id} className="bg-neutral-900 p-4 border border-gray-800 rounded flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-white">{app.candidate?.name || 'Candidat inconnu'}</h3>
                                <p className="text-sm text-gray-500">Poste : {app.job?.title}</p>
                            </div>
                            <span className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded text-xs font-bold border border-blue-900/50">
                                {app.stage?.name || 'Nouveau'}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
