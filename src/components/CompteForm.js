import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config'; // N'oubliez pas d'importer l'URL

function CompteForm() {
  const [compte, setCompte] = useState({ solde: '', dateCreation: '', type: 'COURANT' }); // Valeur par défaut pour le 'type'

  const handleChange = (e) => {
    setCompte({ ...compte, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // CORRECTION: Utilisation de backticks (`) pour la variable
    axios.post(`${API_BASE_URL}/comptes`, compte) 
      .then(response => {
        alert('Compte ajouté avec succès !');
        // Optionnel: Réinitialiser le formulaire
        setCompte({ solde: '', dateCreation: '', type: 'COURANT' });
      })
      .catch(error => console.error(error)); 
  };

  return (
    <div className="container mt-4 p-4 border rounded">
      <h2>Ajouter un Compte</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input 
            type="number" 
            name="solde" 
            className="form-control" 
            value={compte.solde}
            onChange={handleChange} 
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input 
            type="date" 
            name="dateCreation" 
            className="form-control" 
            value={compte.dateCreation}
            onChange={handleChange} 
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select 
            name="type" 
            className="form-select" 
            value={compte.type}
            onChange={handleChange}
          >
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Ajouter</button>
      </form>
    </div>
  );
}

export default CompteForm;