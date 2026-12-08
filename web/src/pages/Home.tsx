import LinkButton from "../components/LinkButton";
import { useEffect } from "react";
import { Badge, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import CtaBanner from "../components/CtaBanner";
import HeroBackground from "../components/HeroBackground";
import { commitments, services, steps } from "../data/services";

const useCases = [
  { icon: "bi-receipt", sector: "Finance / Admin", text: "Extraction automatique des factures fournisseurs et pré-saisie comptable." },
  { icon: "bi-headset", sector: "Service client", text: "Agent IA qui répond aux questions fréquentes et transmet les cas complexes." },
  { icon: "bi-briefcase", sector: "Commercial", text: "Qualification des leads entrants et préparation des rendez-vous." },
  { icon: "bi-file-earmark-text", sector: "Juridique / Achats", text: "Analyse de contrats et d'appels d'offres, repérage des clauses clés." },
  { icon: "bi-person-badge", sector: "RH", text: "Pré-tri des candidatures et assistant d'onboarding pour les nouveaux arrivants." },
  { icon: "bi-boxes", sector: "Logistique", text: "Prévisions de stock et alertes automatiques de réapprovisionnement." },
];

export default function Home() {
  useEffect(() => {
    document.title = "Rouage — Audit & intégration IA pour entreprises";
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <HeroBackground />
        <div className="hero-glow" aria-hidden="true" />
        <Container className="position-relative">
          <Row className="justify-content-center text-center">
            <Col lg={10} xl={9}>
              <Badge bg="warning" text="dark" className="mb-3 px-3 py-2 rounded-pill">
                Audit · Automatisation · Agents IA
              </Badge>
              <h1 className="display-4 fw-bold mb-4">
                L'IA comme <span className="text-accent">rouage</span> de votre performance.
              </h1>
              <p className="lead mb-4 mx-auto" style={{ maxWidth: 720 }}>
                Nous aidons les PME et ETI françaises à identifier, construire et déployer des solutions d'intelligence
                artificielle utiles : scripts d'automatisation, agents IA, outils sur mesure. Concrètement, mesurablement,
                en conformité avec le RGPD.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <LinkButton to="/contact" variant="warning" size="lg" className="fw-semibold">
                  Demander un audit <i className="bi bi-arrow-right ms-1" />
                </LinkButton>
                <LinkButton to="/diagnostic" variant="outline-light" size="lg">
                  Diagnostic gratuit en 2 min
                </LinkButton>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="section">
        <Container>
          <div className="text-center mb-5">
            <div className="eyebrow mb-2">Nos expertises</div>
            <h2 className="fw-bold">De l'audit à la mise en production</h2>
            <p className="text-secondary col-lg-7 mx-auto">
              Un interlocuteur unique pour comprendre vos besoins, choisir les bonnes technologies et livrer des solutions
              qui fonctionnent dans votre quotidien.
            </p>
          </div>
          <Row xs={1} md={2} lg={3} className="g-4">
            {services.map((s) => (
              <Col key={s.slug}>
                <Card className="h-100 border-0 shadow-sm card-hover">
                  <Card.Body className="p-4">
                    <span className="icon-badge mb-3"><i className={`bi ${s.icon}`} /></span>
                    <Card.Title as="h3" className="h5 fw-bold">{s.title}</Card.Title>
                    <Card.Text className="text-secondary">{s.tagline}</Card.Text>
                    <Link to={`/services#${s.slug}`} className="stretched-link fw-semibold text-decoration-none">
                      En savoir plus <i className="bi bi-arrow-right" />
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
            <Col>
              <Card className="h-100 border-0 bg-warning-subtle">
                <Card.Body className="p-4 d-flex flex-column justify-content-center">
                  <h3 className="h5 fw-bold">Un projet spécifique ?</h3>
                  <p className="text-secondary">Parlons-en : chaque entreprise est différente.</p>
                  <LinkButton to="/contact" variant="primary" className="align-self-start">Nous écrire</LinkButton>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CAS D'USAGE */}
      <section className="section bg-light">
        <Container>
          <div className="text-center mb-5">
            <div className="eyebrow mb-2">Cas d'usage</div>
            <h2 className="fw-bold">Ce que l'IA peut faire pour vos équipes</h2>
          </div>
          <Row xs={1} md={2} lg={3} className="g-4">
            {useCases.map((u) => (
              <Col key={u.sector}>
                <div className="d-flex gap-3">
                  <span className="icon-badge flex-shrink-0"><i className={`bi ${u.icon}`} /></span>
                  <div>
                    <h3 className="h6 fw-bold mb-1">{u.sector}</h3>
                    <p className="text-secondary mb-0">{u.text}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* MÉTHODE */}
      <section className="section">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={4}>
              <div className="eyebrow mb-2">Notre méthode</div>
              <h2 className="fw-bold">Des gains rapides, puis une montée en puissance</h2>
              <p className="text-secondary">
                Pas de projet tunnel : nous livrons par étapes courtes pour que vous constatiez les résultats très tôt.
              </p>
              <LinkButton to="/methode" variant="outline-primary">Découvrir la méthode</LinkButton>
            </Col>
            <Col lg={8}>
              <Row xs={1} sm={2} className="g-4">
                {steps.map((s, i) => (
                  <Col key={s.title}>
                    <Card className="h-100 border-0 shadow-sm">
                      <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <span className="icon-badge"><i className={`bi ${s.icon}`} /></span>
                          <span className="step-number">0{i + 1}</span>
                        </div>
                        <h3 className="h6 fw-bold">{s.title}</h3>
                        <p className="text-secondary small mb-0">{s.text}</p>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ENGAGEMENTS */}
      <section className="section bg-light">
        <Container>
          <div className="text-center mb-5">
            <div className="eyebrow mb-2">Nos engagements</div>
            <h2 className="fw-bold">Une IA responsable et rentable</h2>
          </div>
          <Row xs={1} sm={2} lg={4} className="g-4 text-center">
            {commitments.map((c) => (
              <Col key={c.title}>
                <span className="icon-badge mb-3"><i className={`bi ${c.icon}`} /></span>
                <h3 className="h6 fw-bold">{c.title}</h3>
                <p className="text-secondary small">{c.text}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <div className="pt-5" />
      <CtaBanner />
    </>
  );
}
