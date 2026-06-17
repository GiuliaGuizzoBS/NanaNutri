import { useState } from "react";

import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";

export default function UserStartModal() {
  const { styles } = useAccessibility();
  const { user, createUser, loading, apiMessage } = useUser();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading || user) {
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError("Digite um nome com pelo menos 2 caracteres.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await createUser(name);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-sm rounded-2xl border ${styles.border} ${styles.panel} p-6 shadow-2xl`}
      >
        <div className="mb-6 text-center">
          <p className={`text-sm font-bold uppercase tracking-wide ${styles.muted}`}>
            Bem-vindo ao NanaNutri
          </p>
          <h2 className="mt-2 text-2xl font-black">Como posso te chamar?</h2>
        </div>

        <label className="text-sm font-bold" htmlFor="user-name">
          Nome
        </label>
        <input
          id="user-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoFocus
          className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-300"
          placeholder="Samuel"
        />

        {error && <p className="mt-3 text-sm font-bold text-red-400">{error}</p>}
        {apiMessage && <p className={`mt-3 text-sm ${styles.muted}`}>{apiMessage}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-xl border-b-4 border-green-700 bg-green-500 py-3 font-black text-white transition hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Entrando..." : "Começar trilha"}
        </button>
      </form>
    </div>
  );
}
