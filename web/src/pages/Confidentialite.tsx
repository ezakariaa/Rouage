import { Container } from "react-bootstrap";
import PageHeader from "../components/PageHeader";

// À faire relire : modèle de politique de confidentialité RGPD.
export default function Confidentialite() {
  return (
    <>
      <PageHeader title="Politique de confidentialité" />
      <section className="section">
        <Container className="col-lg-8">
          <h2 className="h5 fw-bold">Responsable du traitement</h2>
          <p>Rouage, [adresse]. Contact : contact@rouage.fr</p>

          <h2 className="h5 fw-bold mt-4">Données collectées</h2>
          <p>
            Via le formulaire de contact : nom, e-mail, société, téléphone (facultatif), effectif, besoin et message. Via le
            diagnostic : e-mail, société et réponses au questionnaire.
          </p>

          <h2 className="h5 fw-bold mt-4">Finalités et base légale</h2>
          <p>
            Traitement de votre demande et suivi de la relation commerciale, sur la base de votre consentement (art. 6.1.a
            RGPD). Les données ne sont ni revendues ni cédées.
          </p>

          <h2 className="h5 fw-bold mt-4">Durée de conservation</h2>
          <p>3 ans à compter du dernier contact, conformément aux recommandations de la CNIL.</p>

          <h2 className="h5 fw-bold mt-4">Hébergement</h2>
          <p>Les données sont stockées sur Google Cloud / Firebase, dans l'Union européenne (multi-région eur3 : Belgique et Pays-Bas).</p>

          <h2 className="h5 fw-bold mt-4">Vos droits</h2>
          <p>
            Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité.
            Écrivez à contact@rouage.fr. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
          </p>

          <h2 className="h5 fw-bold mt-4">Cookies</h2>
          <p>Ce site n'utilise aucun cookie publicitaire ni de mesure d'audience tiers.</p>
        </Container>
      </section>
    </>
  );
}
