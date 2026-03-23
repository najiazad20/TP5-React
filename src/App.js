import { useState } from 'react';
import { ContextDUtilisateur } from './ContextDUtilisateur';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import TemperatureConvertor from './TemperatureConver';
import Profil from './Profil';
import './App.css';
function App() {
  const [utilisateur, setUtilisateur] = useState({
    nom: 'Alice',
    connecte: true
  });
  return (
    <ContextDUtilisateur.Provider value={{ utilisateur, setUtilisateur }}>
 
      <div className="App"> 
    
        <header className="App-header">
          <h1>TP React débutant</h1>
          
          <div className="container mt-4"> 
            <h2>Formulaire Contrôlé</h2>
            <FormulaireControle />
            
            <hr />
            
            <h2>Formulaire Non-Contrôlé</h2>
            <FormulaireNonControle />
            
            <hr />
            
            <h2>Lifting State Up</h2>
            <TemperatureConvertor />
            
            <hr />
            
            <h2>Profil Utilisateur</h2>
            <Profil />
          </div>
        </header>
      </div>
    </ContextDUtilisateur.Provider>
  );
}

export default App;