'use client';

export default function DashboardHome() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8 tracking-tight">TABLEAU DE BORD</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Carte Statistique 1 */}
                <div className="bg-black border border-gray-800 p-6 rounded-lg relative overflow-hidden group hover:border-red-900 transition duration-300">
                    <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl group-hover:opacity-20 transition text-white">📊</div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Activité</h3>
                    <p className="text-2xl font-bold text-white">Bienvenue</p>
                    <p className="text-sm text-gray-400 mt-2">Sélectionnez une action dans le menu.</p>
                </div>

                {/* Carte Statistique 2 (Exemple) */}
                <div className="bg-black border border-gray-800 p-6 rounded-lg relative overflow-hidden hover:border-red-900 transition duration-300">
                     <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl text-white">💼</div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Offres</h3>
                    <p className="text-2xl font-bold text-white">--</p>
                    <p className="text-sm text-gray-400 mt-2">Postes actifs</p>
                </div>

                 {/* Carte Statistique 3 (Exemple) */}
                 <div className="bg-black border border-gray-800 p-6 rounded-lg relative overflow-hidden hover:border-red-900 transition duration-300">
                     <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl text-white">👥</div>
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Candidatures</h3>
                    <p className="text-2xl font-bold text-white">--</p>
                    <p className="text-sm text-gray-400 mt-2">En cours de traitement</p>
                </div>
            </div>
        </div>
    );
}
