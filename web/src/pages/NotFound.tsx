import LinkButton from "../components/LinkButton";
import { Container } from "react-bootstrap";

export default function NotFound() {
  return (
    <section className="page-header text-center pb-5" style={{ minHeight: "70vh" }}>
      <Container>
        <i className="bi bi-gear display-1 text-accent" />
        <h1 className="fw-bold mt-3">Page introuvable</h1>
        <p className="mb-4">Ce rouage semble manquer à la mécanique.</p>
        <LinkButton to="/" variant="warning">Retour à l'accueil</LinkButton>
      </Container>
    </section>
  );
}
