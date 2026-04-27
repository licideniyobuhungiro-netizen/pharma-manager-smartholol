import React, { useState, useEffect } from 'react';
import api from './api/axiosConfig'; // On utilise l'instance axios corrigée

function App() {
  const [medicaments, setMedicaments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // 1. Charger les médicaments depuis Django
  const fetchMedicaments = async () => {
    try {
      setLoading(true);
      const response = await api.get('medicaments/'); // Vérifie ton URL backend
      setMedicaments(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
      alert("Impossible de contacter le serveur Django !");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicaments();
  }, []);

  // 2. Filtrage pour la recherche
  const filteredMedicaments = medicaments.filter(m =>
    m.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'Arial', padding: '30px', maxWidth: '1000px', margin: 'auto' }}>
      <header style={{ borderBottom: '2px solid #2ecc71', marginBottom: '20px' }}>
        <h1 style={{ color: '#27ae60' }}>💊 Pharma Manager Pro</h1>
      </header>

      {/* Barre de Recherche */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Rechercher un médicament..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      {loading ? (
        <p>Chargement des médicaments...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ backgroundColor: '#2ecc71', color: 'white' }}>
              <th style={{ padding: '12px' }}>Nom</th>
              <th style={{ padding: '12px' }}>Description</th>
              <th style={{ padding: '12px' }}>Stock Actuel</th>
              <th style={{ padding: '12px' }}>Prix</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicaments.map((m) => (
              <tr key={m.id} style={{ borderBottom: '1px solid #ddd', textAlign: 'center' }}>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{m.nom}</td>
                <td style={{ padding: '10px' }}>{m.description}</td>
                <td style={{ 
                  padding: '10px', 
                  color: m.stock_actuel <= m.stock_minimum ? 'red' : 'black',
                  fontWeight: m.stock_actuel <= m.stock_minimum ? 'bold' : 'normal'
                }}>
                  {m.stock_actuel} {m.stock_actuel <= m.stock_minimum && "(Stock Bas !)"}
                </td>
                <td style={{ padding: '10px' }}>{m.prix} DH</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {filteredMedicaments.length === 0 && !loading && (
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
          Aucun médicament trouvé.
        </p>
      )}
    </div>
  );
}

export default App;