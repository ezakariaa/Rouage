import { Container } from "react-bootstrap";
import { useEffect } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function PageHeader({ eyebrow, title, subtitle }: Props) {
  useEffect(() => {
    document.title = `${title} — Rouage`;
  }, [title]);

  return (
    <section className="page-header">
      <Container>
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h1 className="display-5 fw-bold">{title}</h1>
        {subtitle && <p className="lead col-lg-8 mb-0">{subtitle}</p>}
      </Container>
    </section>
  );
}
