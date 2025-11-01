import React from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  return (
    <div className="container">
      {/* Ajout d'un titre simple pour l'application */}
      <h1 className="my-4 text-center">Gestion des Comptes Clients</h1>
      
      {/* Le formulaire pour ajouter un compte */}
      <CompteForm />
      
      {/* La liste des comptes */}
      <CompteList />
    </div>
  );
}

export default App;