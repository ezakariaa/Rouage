import { Col, Container, Row } from "react-bootstrap";
import CtaBanner from "../components/CtaBanner";
import PageHeader from "../components/PageHeader";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Nos services IA pour les entreprises"
        subtitle="Du diagnostic à l'intégration, nous vous accompagnons sur toute la chaîne pour transformer l'IA en gains concrets."
      />
      <section className="section">
        <Container>
          {services.map((s, i) => (
            <Row key={s.slug} id={s.slug} className={`service-anchor g-5 py-5 ${i > 0 ? "border-top" : ""}`}>
              <Col lg={5}>
                <span className="icon-badge mb-3"><i className={`bi ${s.icon}`} /></span>
                <h2 className="fw-bold">{s.title}</h2>
                <p className="lead text-secondary">{s.tagline}</p>
                <p>{s.description}</p>
              </Col>
              <Col lg={4}>
                <h3 className="h6 text-uppercase text-secondary fw-bold mb-3">Livrables</h3>
                <ul className="list-unstyled">
                  {s.deliverables.map((d) => (
                    <li key={d} className="mb-2 d-flex">
                      <i className="bi bi-check-lg text-success me-2" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </Col>
              <Col lg={3}>
                <h3 className="h6 text-uppercase text-secondary fw-bold mb-3">Exemples</h3>
                <ul className="list-unstyled">
                  {s.examples.map((e) => (
                    <li key={e} className="mb-2">
                      <span className="badge text-bg-light border fw-normal text-wrap text-start">{e}</span>
                    </li>
                  ))}
                </ul>
              </Col>
            </Row>
          ))}
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
