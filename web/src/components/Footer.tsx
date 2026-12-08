import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { services } from "../data/services";

export default function Footer() {
  return (
    <footer className="bg-dark text-white-50 pt-5 pb-4 mt-auto">
      <Container>
        <Row className="g-4">
          <Col md={4}>
            <div className="text-white fw-bold fs-5 mb-2">
              <i className="bi bi-gear-wide-connected text-accent me-2" />
              Rouage
            </div>
            <p className="small">
              Audit et intégration de l'intelligence artificielle pour améliorer la performance des entreprises françaises.
            </p>
          </Col>
          <Col sm={6} md={4}>
            <h6 className="text-white">Services</h6>
            <ul className="list-unstyled small">
              {services.map((s) => (
                <li key={s.slug} className="mb-1">
                  <Link to={`/services#${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </Col>
          <Col sm={6} md={4}>
            <h6 className="text-white">Contact</h6>
            <ul className="list-unstyled small">
              <li className="mb-1"><i className="bi bi-envelope me-2" /><a href="mailto:contact@rouage.fr">contact@rouage.fr</a></li>
              <li className="mb-1"><i className="bi bi-geo-alt me-2" />France — interventions sur site et à distance</li>
              <li className="mb-1"><i className="bi bi-calendar-check me-2" /><Link to="/contact">Prendre rendez-vous</Link></li>
            </ul>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <div className="d-flex flex-column flex-sm-row justify-content-between small gap-2">
          <span>© {new Date().getFullYear()} Rouage. Tous droits réservés.</span>
          <span className="d-flex gap-3">
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/confidentialite">Confidentialité</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
