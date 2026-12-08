import { useState, type FormEvent } from "react";
import { Alert, Button, Card, Col, Container, Form, ProgressBar, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { computeScore, levelFor, questions } from "../data/diagnostic";
import { errorMessage, submitDiagnostic } from "../lib/firebase";

type Status = "idle" | "sending" | "sent" | "error";

export default function Diagnostic() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const done = step >= questions.length;
  const score = computeScore(answers);
  const level = levelFor(score);

  function choose(value: number) {
    const q = questions[step];
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setStep((s) => s + 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setStatus("idle");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitDiagnostic({ email, company, answers, score, level: level.name, consent });
      setStatus("sent");
    } catch (err) {
      setError(errorMessage(err));
      setStatus("error");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Diagnostic gratuit"
        title="Quelle est votre maturité IA ?"
        subtitle="6 questions, 2 minutes, pour savoir où l'IA peut vous faire gagner du temps dès maintenant."
      />
      <section className="section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              {!done ? (
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4 p-md-5">
                    <div className="d-flex justify-content-between small text-secondary mb-2">
                      <span>Question {step + 1} / {questions.length}</span>
                      {step > 0 && (
                        <button type="button" className="btn btn-link btn-sm p-0" onClick={() => setStep((s) => s - 1)}>
                          <i className="bi bi-arrow-left" /> Précédente
                        </button>
                      )}
                    </div>
                    <ProgressBar now={(step / questions.length) * 100} variant="warning" className="mb-4" style={{ height: 6 }} />
                    <h2 className="h4 fw-bold mb-4">{questions[step].label}</h2>
                    <div className="d-grid gap-2">
                      {questions[step].options.map((opt, i) => (
                        <Button
                          key={opt}
                          variant={answers[questions[step].id] === i ? "primary" : "outline-secondary"}
                          className="text-start py-3"
                          onClick={() => choose(i)}
                        >
                          {opt}
                        </Button>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              ) : (
                <Card className="border-0 shadow-sm">
                  <Card.Body className="p-4 p-md-5">
                    <Row className="align-items-center g-4 mb-4">
                      <Col md="auto" className="text-center">
                        <ScoreRing score={score} />
                      </Col>
                      <Col>
                        <div className="eyebrow">Votre niveau</div>
                        <h2 className="fw-bold">{level.name}</h2>
                        <p className="text-secondary mb-0">{level.summary}</p>
                      </Col>
                    </Row>
                    <h3 className="h6 text-uppercase text-secondary fw-bold">Nos recommandations</h3>
                    <ul className="list-unstyled mb-4">
                      {level.recommendations.map((r) => (
                        <li key={r} className="mb-2"><i className="bi bi-arrow-right-circle text-accent me-2" />{r}</li>
                      ))}
                    </ul>

                    <hr className="my-4" />

                    {status === "sent" ? (
                      <Alert variant="success" className="mb-0">
                        <i className="bi bi-check-circle me-2" />
                        Merci ! Nous vous recontactons sous 48 h ouvrées avec une analyse personnalisée.
                      </Alert>
                    ) : (
                      <Form onSubmit={onSubmit}>
                        <h3 className="h5 fw-bold">Recevoir une analyse personnalisée</h3>
                        <p className="text-secondary small">Un consultant étudie vos réponses et vous propose les 3 premiers chantiers à lancer.</p>
                        <Row className="g-3">
                          <Col md={6}>
                            <Form.Control type="email" placeholder="E-mail professionnel" required value={email} onChange={(e) => setEmail(e.target.value)} />
                          </Col>
                          <Col md={6}>
                            <Form.Control placeholder="Société" required value={company} onChange={(e) => setCompany(e.target.value)} />
                          </Col>
                          <Col xs={12}>
                            <Form.Check
                              id="diag-consent"
                              required
                              checked={consent}
                              onChange={(e) => setConsent(e.target.checked)}
                              label={
                                <span className="small">
                                  J'accepte que Rouage utilise ces informations pour me recontacter.{" "}
                                  <Link to="/confidentialite">Politique de confidentialité</Link>
                                </span>
                              }
                            />
                          </Col>
                        </Row>
                        {status === "error" && <Alert variant="danger" className="mt-3 mb-0">{error}</Alert>}
                        <div className="d-flex flex-wrap gap-2 mt-4">
                          <Button type="submit" variant="warning" className="fw-semibold" disabled={status === "sending"}>
                            {status === "sending" ? <Spinner size="sm" /> : "Recevoir mon analyse"}
                          </Button>
                          <Button variant="link" onClick={restart}>Recommencer</Button>
                        </div>
                      </Form>
                    )}
                  </Card.Body>
                </Card>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <svg className="score-ring" viewBox="0 0 160 160" role="img" aria-label={`Score : ${score} sur 100`}>
      <circle cx="80" cy="80" r={r} fill="none" stroke="#e9ecef" strokeWidth="12" />
      <circle
        cx="80"
        cy="80"
        r={r}
        fill="none"
        stroke="#f5a524"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - score / 100)}
        transform="rotate(-90 80 80)"
      />
      <text x="80" y="88" textAnchor="middle" fontSize="34" fontWeight="700" fill="#0f1b2d">{score}</text>
      <text x="80" y="110" textAnchor="middle" fontSize="12" fill="#5b6b82">/ 100</text>
    </svg>
  );
}
