import LinkButton from "../components/LinkButton";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Alert, Button, Card, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { errorMessage, submitContact, type CompanySize, type ContactPayload, type Need } from "../lib/firebase";

const needOptions: { value: Need; label: string }[] = [
  { value: "audit", label: "Audit IA / feuille de route" },
  { value: "automatisation", label: "Automatisation & scripts" },
  { value: "agent-ia", label: "Agent IA / chatbot" },
  { value: "outil-sur-mesure", label: "Outil sur mesure" },
  { value: "formation", label: "Formation des équipes" },
  { value: "autre", label: "Autre" },
];

const sizes: { value: CompanySize; label: string }[] = [
  { value: "1-9", label: "1 à 9 salariés" },
  { value: "10-49", label: "10 à 49 salariés" },
  { value: "50-249", label: "50 à 249 salariés" },
  { value: "250+", label: "250 salariés et plus" },
];

const empty: ContactPayload = {
  name: "",
  email: "",
  company: "",
  phone: "",
  size: "10-49",
  needs: [],
  message: "",
  consent: false,
  website: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactPayload>(empty);
  const [validated, setValidated] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const set =
    (key: keyof ContactPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function toggleNeed(need: Need) {
    setForm((f) => ({
      ...f,
      needs: f.needs.includes(need) ? f.needs.filter((n) => n !== need) : [...f.needs, need],
    }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setValidated(true);
    if (!e.currentTarget.checkValidity() || form.needs.length === 0) return;

    setStatus("sending");
    setError("");
    try {
      await submitContact(form);
      setStatus("sent");
      setForm(empty);
      setValidated(false);
    } catch (err) {
      setError(errorMessage(err));
      setStatus("error");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet"
        subtitle="Décrivez votre besoin : nous vous répondons sous 48 h ouvrées pour planifier un échange découverte gratuit."
      />
      <section className="section">
        <Container>
          <Row className="g-5">
            <Col lg={8}>
              {status === "sent" ? (
                <Alert variant="success" className="p-4">
                  <h2 className="h5 fw-bold"><i className="bi bi-check-circle me-2" />Message envoyé !</h2>
                  <p className="mb-0">Merci pour votre demande. Un consultant Rouage revient vers vous très rapidement.</p>
                </Alert>
              ) : (
                <Form noValidate validated={validated} onSubmit={onSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group controlId="name">
                        <Form.Label>Nom et prénom *</Form.Label>
                        <Form.Control required maxLength={120} value={form.name} onChange={set("name")} />
                        <Form.Control.Feedback type="invalid">Champ requis.</Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="email">
                        <Form.Label>E-mail professionnel *</Form.Label>
                        <Form.Control type="email" required maxLength={200} value={form.email} onChange={set("email")} />
                        <Form.Control.Feedback type="invalid">E-mail invalide.</Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="company">
                        <Form.Label>Société *</Form.Label>
                        <Form.Control required maxLength={160} value={form.company} onChange={set("company")} />
                        <Form.Control.Feedback type="invalid">Champ requis.</Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group controlId="phone">
                        <Form.Label>Téléphone</Form.Label>
                        <Form.Control type="tel" maxLength={30} value={form.phone} onChange={set("phone")} />
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group controlId="size">
                        <Form.Label>Effectif *</Form.Label>
                        <Form.Select value={form.size} onChange={set("size")}>
                          {sizes.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Label>Votre besoin *</Form.Label>
                      <div className="d-flex flex-wrap gap-2">
                        {needOptions.map((n) => (
                          <Form.Check
                            key={n.value}
                            type="checkbox"
                            id={`need-${n.value}`}
                            inline
                            label={n.label}
                            checked={form.needs.includes(n.value)}
                            onChange={() => toggleNeed(n.value)}
                          />
                        ))}
                      </div>
                      {validated && form.needs.length === 0 && (
                        <div className="invalid-feedback d-block">Sélectionnez au moins un besoin.</div>
                      )}
                    </Col>
                    <Col xs={12}>
                      <Form.Group controlId="message">
                        <Form.Label>Message *</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={6}
                          required
                          minLength={10}
                          maxLength={5000}
                          placeholder="Ex. : nous passons 2 jours par semaine à ressaisir des bons de commande…"
                          value={form.message}
                          onChange={set("message")}
                        />
                        <Form.Control.Feedback type="invalid">Merci de décrire votre besoin (10 caractères min.).</Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    {/* Pot de miel anti-spam */}
                    <div className="hp-field" aria-hidden="true">
                      <label htmlFor="website">Site web</label>
                      <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                    </div>

                    <Col xs={12}>
                      <Form.Check
                        id="consent"
                        required
                        checked={form.consent}
                        onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                        feedback="Votre accord est nécessaire pour traiter votre demande."
                        feedbackType="invalid"
                        label={
                          <span className="small">
                            J'accepte que mes données soient utilisées par Rouage pour traiter ma demande. Elles ne sont
                            jamais revendues. <Link to="/confidentialite">En savoir plus</Link>
                          </span>
                        }
                      />
                    </Col>
                  </Row>

                  {status === "error" && <Alert variant="danger" className="mt-3">{error}</Alert>}

                  <Button type="submit" variant="warning" size="lg" className="mt-4 fw-semibold" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <><Spinner size="sm" className="me-2" />Envoi…</>
                    ) : (
                      <>Envoyer ma demande <i className="bi bi-send ms-1" /></>
                    )}
                  </Button>
                </Form>
              )}
            </Col>
            <Col lg={4}>
              <Card className="border-0 bg-light">
                <Card.Body className="p-4">
                  <h2 className="h5 fw-bold mb-3">Ce qui se passe ensuite</h2>
                  <ol className="ps-3 text-secondary">
                    <li className="mb-2">Nous lisons votre demande et revenons vers vous sous 48 h ouvrées.</li>
                    <li className="mb-2">Échange découverte de 30 min (visio ou téléphone), gratuit.</li>
                    <li className="mb-2">Proposition d'accompagnement chiffrée et sans engagement.</li>
                  </ol>
                  <hr />
                  <p className="mb-1"><i className="bi bi-envelope me-2 text-accent" /><a href="mailto:contact@rouage.fr">contact@rouage.fr</a></p>
                  <p className="mb-0 small text-secondary"><i className="bi bi-geo-alt me-2 text-accent" />Partout en France, sur site ou à distance</p>
                </Card.Body>
              </Card>
              <Card className="border-0 mt-3 bg-warning-subtle">
                <Card.Body className="p-4">
                  <h2 className="h6 fw-bold">Pas encore sûr de votre besoin ?</h2>
                  <p className="small text-secondary">Faites notre diagnostic de maturité IA en 2 minutes.</p>
                  <LinkButton to="/diagnostic" variant="primary" size="sm">Faire le diagnostic</LinkButton>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
