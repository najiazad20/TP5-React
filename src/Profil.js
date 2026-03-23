import { useContext } from 'react';
import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
  const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);

  const deconnexion = () => {
    setUtilisateur({ nom: '', connecte: false });
  };

  return (
    <div>
      {utilisateur.connecte ? (
        <>
          {/* Nssiti ma sadditich balise <p> hna */}
          <p>Bienvenue, {utilisateur.nom}</p> 

          <button onClick={deconnexion}>Se déconnecter</button>
        </>
      ) : (
        /* Nssiti ma sadditich balise <p> hna */
        <p>Veuillez vous connecter.</p>
      )}
    </div>
  );
}

export default Profil;