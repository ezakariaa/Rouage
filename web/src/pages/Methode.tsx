import { Accordion, Col, Container, Row } from "react-bootstrap";
import CtaBanner from "../components/CtaBanner";
import PageHeader from "../components/PageHeader";
import { steps } from "../data/services";

const faq = [
  {
    q: "Combien coûte un audit IA ?",
    a: "Le tarif dépend de la taille de l'entreprise et du périmètre. Un échange découverte gratuit nous permet de vous proposer un devis précis et forfaitaire.",
  },
  {
    q: "Nos données sont-elles en sécurité ?",
    a: "Oui. Nous privilégions un hébergement en Europe, appliquons la minimisation des données et signons un accord de traitement (DPA) conforme au RGPD. Aucune donnée n'est utilisée pour entraîner des modèles tiers sans votre accord.",
  },
  {
    q: "Faut-il des compétences techniques en interne ?",
    a: "Non. Nous livrons des solutions clés en main, documentées, et formons vos équipes à leur utilisation. Si vous avez une équipe technique, nous travaillons avec elle.",
  },
  {
    q: "Combien de temps avant les premiers résultats ?",
    a: "Nous visons un premier gain concret (une automatisation, un assistant) dans les premières semaines du projet, avant d'étendre progressivement.",
  },
  {
    q: "Êtes-vous liés à un éditeur ou un modèle d'IA ?",
    a: "Non. Nous choisissons la technologie la plus adaptée à votre besoin, votre budget et vos contraintes de confidentialité, y compris des modèles open source hébergés en Europe.",
  },
  {
    q: "Mon projet peut-il être financé ?",
    a: "Selon votre situation, des dispositifs publics d'accompagnement à la transformation numérique peuvent exister (Bpifrance, régions, OPCO pour la formation). Nous vous aidons à les identifier.",
  },
];

export default function Methode() {
  return (
    <>
      <PageHeader
        eyebrow="Méthode"
        title="Une démarche pragmatique, étape par étape"
        subtitle="Nous partons de vos irritants métier, pas de la technologie. Chaque étape produit un résultat tangible."
      />
      <section className="section">
        <Container>
          <Row className="g-4">
            {steps.map((s, i) => (
              <Col md={6} lg={3} key={s.title}>
                <div className="h-100 p-4 rounded-4 bg-light">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="icon-badge"><i className={`bi ${s.icon}`} /></span>
                    <span className="display-6 fw-bold text-secondary opacity-25">0{i + 1}</span>
                  </div>
                  <h2 className="h5 fw-bold">{s.title}</h2>
                  <p className="text-secondary mb-0">{s.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="section bg-light">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h2 className="fw-bold text-center mb-4">Questions fréquentes</h2>
              <Accordion flush className="shadow-sm rounded-3 overflow-hidden">
                {faq.map((f, i) => (
                  <Accordion.Item eventKey={String(i)} key={f.q}>
                    <Accordion.Header>{f.q}</Accordion.Header>
                    <Accordion.Body className="text-secondary">{f.a}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>
      <div className="pt-5" />
      <CtaBanner />
    </>
  );
}
