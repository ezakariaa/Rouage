import LinkButton from "./LinkButton";
import { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/services", label: "Services" },
  { to: "/methode", label: "Méthode" },
  { to: "/diagnostic", label: "Diagnostic gratuit" },
];

export default function Header() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setExpanded(false);

  // Transparent en haut de page, fond plein dès que l'on défile.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || expanded;

  return (
    <Navbar
      variant="dark"
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className={`site-header ${solid ? "is-solid" : ""}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close} className="fw-bold fs-4 d-flex align-items-center gap-2">
          <i className="bi bi-gear-wide-connected" aria-hidden="true" />
          Rouage
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            {links.map((l) => (
              <Nav.Link key={l.to} as={NavLink} to={l.to} onClick={close}>
                {l.label}
              </Nav.Link>
            ))}
            <LinkButton to="/contact" variant="warning" className="ms-lg-3 mt-2 mt-lg-0 fw-semibold" onClick={close}>
              Demander un audit
            </LinkButton>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
