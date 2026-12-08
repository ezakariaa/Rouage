import LinkButton from "./LinkButton";
import { Container } from "react-bootstrap";

export default function CtaBanner() {
  return (
    <section className="section pt-0">
      <Container>
        <div className="cta-banner p-5 d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
          <div>
            <h2 className="h3 fw-bold mb-2">Par où commencer avec l'IA ?</h2>
            <p className="mb-0 text-white-50">
              Faites le diagnostic en 2 minutes ou réservez un échange découverte gratuit de 30 minutes.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <LinkButton to="/diagnostic" variant="outline-light" size="lg">
              Faire le diagnostic
            </LinkButton>
            <LinkButton to="/contact" variant="warning" size="lg" className="fw-semibold">
              Nous contacter
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
