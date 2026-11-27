import { useState, useContext } from "react";
import Studentcard from "../components/studentcard";
import StudentForm from "../components/StudentFrom";
import { StudentContext } from "../context/StudentContext";



function Etudiants() {
  
  const { etudiants, setEtudiants } = useContext(StudentContext);
  const [recherche, setRecherche] = useState("");

  
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantFormate = {
      id: nouvelEtudiant.id,
      np: `${nouvelEtudiant.nom} ${nouvelEtudiant.prenom}`,
      email: nouvelEtudiant.email,
      tel: nouvelEtudiant.telephone,
      fil: nouvelEtudiant.filiere,
      anne: nouvelEtudiant.anneeEtude,
      groupe: nouvelEtudiant.groupe,
      ville: nouvelEtudiant.ville,
      image: nouvelEtudiant.image,
    };
    setEtudiants((anciens) => [...anciens, etudiantFormate]);
  }

  
  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id) {
    const nouveauNp = prompt("Saisir le nouveau nom et prénom : ");
    if (nouveauNp !== null && nouveauNp.trim() !== "") {
      setEtudiants((anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id ? { ...etudiant, np: nouveauNp.trim() } : etudiant
        )
      );
    }
  }

  
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.fil.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <h1>Gestion des étudiants</h1>

      <input
        type="text"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="actions">
        <StudentForm onAjouterEtudiant={ajouterEtudiant} />
      </div>

      <div className="liste-etudiants">
        {etudiantsFiltres.map((etudiant) => (
          <Studentcard
            key={etudiant.id}
            id={etudiant.id}
            np={etudiant.np}
            email={etudiant.email}
            tel={etudiant.tel}
            fil={etudiant.fil}
            anne={etudiant.anne}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </div>
  );
}

export default Etudiants;