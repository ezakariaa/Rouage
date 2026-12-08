import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  to: string;
  variant?: string;
  size?: "sm" | "lg";
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Lien de navigation interne stylé comme un bouton Bootstrap. */
export default function LinkButton({ to, variant = "primary", size, className = "", onClick, children }: Props) {
  const classes = ["btn", `btn-${variant}`, size && `btn-${size}`, className].filter(Boolean).join(" ");
  return (
    <Link to={to} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
