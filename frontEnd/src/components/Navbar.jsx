import { Link, useLocation } from "react-router-dom";

import { useAccessibility } from "../context/useAccessibility";

const links = [
  { to: "/", label: "Trilha" },
  { to: "/ranking", label: "Ranking" }
];

export default function Navbar() {
  const location = useLocation();
  const { styles } = useAccessibility();

  return (
    <nav className={`border-t ${styles.border} ${styles.header}`}>
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-3">
        {links.map((link) => {
          const active = location.pathname === link.to;

          return (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-xl px-4 py-2 text-sm font-black transition ${
                active ? "bg-green-500 text-white" : styles.muted
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
