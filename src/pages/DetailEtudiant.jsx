import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find(
    (etudiant) => etudiant.id === Number(id)
  );


  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      <img src={etudiant.image} alt="Photo de l'étudiant" />

      <p><strong>Nom et prénom :</strong> {etudiant.np}</p>
      <p><strong>Email :</strong> {etudiant.email}</p>
      <p><strong>Téléphone :</strong> {etudiant.tel}</p>
      <p><strong>Filière :</strong> {etudiant.fil}</p>
      <p><strong>Année :</strong> {etudiant.anne}</p>
      <p><strong>Groupe :</strong> {etudiant.groupe}</p>
      <p><strong>Ville :</strong> {etudiant.ville || "Non renseignée"}</p>
    </section>
  );
}

export default DetailEtudiant;