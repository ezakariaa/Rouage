import { Container } from "react-bootstrap";
import PageHeader from "../components/PageHeader";

// À COMPLÉTER avec les informations réelles de la société (obligation légale, art. 6 LCEN).
export default function MentionsLegales() {
  return (
    <>
      <PageHeader title="Mentions légales" />
      <section className="section">
        <Container className="col-lg-8">
          <h2 className="h5 fw-bold">Éditeur du site</h2>
          <p>
            Rouage — [forme juridique] au capital de [montant] €<br />
            Siège social : [adresse]<br />
            RCS [ville] [numéro] — SIRET [numéro]<br />
            N° TVA intracommunautaire : [numéro]<br />
            Directeur de la publication : [nom]<br />
            Contact : contact@rouage.fr
          </p>
          <h2 className="h5 fw-bold mt-4">Hébergement</h2>
          <p>
            Google Ireland Limited (Firebase Hosting), Gordon House, Barrow Street, Dublin 4, Irlande.
          </p>
          <h2 className="h5 fw-bold mt-4">Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus de ce site (textes, visuels, logo) est la propriété de Rouage, sauf mention contraire.
            Toute reproduction sans autorisation est interdite.
          </p>
        </Container>
      </section>
    </>
  );
}
