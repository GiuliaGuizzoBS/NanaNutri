import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer";
import Header from "../components/Header";
import NanaNutriLogo from "../assets/NanaNutriLogo.png";
import { useAccessibility } from "../context/useAccessibility";
import { useUser } from "../context/useUser";

export default function Start() {
  const navigate = useNavigate();
  const { styles } = useAccessibility();
  const { user, createUser, logoutLocalUser, loading, apiMessage } = useUser();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
      navigate("/trilha");
    } finally {
      setSubmitting(false);
    }
  }

  function handleNewProfile() {
    logoutLocalUser();
    setName("");
    setError("");
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${styles.page}`}
    >
      <Header />

      <main className="mx-auto flex max-w-md flex-col px-4 py-10">
        <section className="mb-8 text-center">
          <img
            src={NanaNutriLogo}
            alt="Logo NanaNutri"
            className="mx-auto h-28 w-28 object-contain"
          />
          <h1 className="mt-4 text-4xl font-black leading-tight">NanaNutri</h1>
          <p
            className={`mx-auto mt-3 max-w-sm text-sm leading-relaxed ${styles.muted}`}
          >
            Aprenda nutrição em uma trilha gamificada, avance por níveis e
            acompanhe sua pontuação.
          </p>
        </section>

        <section
          className={`rounded-2xl border ${styles.border} ${styles.panel} p-5 shadow-lg`}
        >
          {loading ? (
            <p className={`text-sm ${styles.muted}`}>Carregando perfil...</p>
          ) : user ? (
            <div>
              <p className="text-sm font-black uppercase">Perfil ativo</p>
              <h2 className="mt-2 text-2xl font-black">
                Olá,&nbsp; {user.nome}
              </h2>
              <p className={`mt-1 text-sm ${styles.muted}`}>
                Você tem {user.pontuacaoTotal || 0} pontos no NanaNutri.
              </p>

              <div className="mt-6 grid gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/trilha")}
                  className={`rounded-xl border-b-4 py-3 font-black ${styles.primary} ${styles.focus}`}
                >
                  Continuar trilha
                </button>
                <button
                  type="button"
                  onClick={handleNewProfile}
                  className={`rounded-xl border px-4 py-3 font-black ${styles.button} ${styles.border} ${styles.focus}`}
                >
                  Usar outro perfil
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p className="text-sm font-black uppercase">Começar</p>
              <h2 className="mt-2 text-2xl font-black">
                Como posso te chamar?
              </h2>

              <label
                className="mt-5 block text-sm font-bold"
                htmlFor="user-name"
              >
                Nome do perfil
              </label>
              <input
                id="user-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none ${styles.subtlePanel} ${styles.border} ${styles.focus}`}
                placeholder="Digite seu nome"
              />

              {error && (
                <p
                  className={`mt-3 rounded-xl border p-3 text-sm font-bold ${styles.danger}`}
                >
                  {error}
                </p>
              )}
              {apiMessage && (
                <p className={`mt-3 text-sm ${styles.muted}`}>{apiMessage}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`mt-6 w-full rounded-xl border-b-4 py-3 font-black transition hover:brightness-110 active:translate-y-1 active:border-b-2 disabled:cursor-wait disabled:opacity-70 ${styles.primary} ${styles.focus}`}
              >
                {submitting ? "Entrando..." : "Entrar na trilha"}
              </button>
            </form>
          )}
        </section>

        <section
          className={`mt-6 w-full rounded-2xl border ${styles.border} ${styles.subtlePanel} p-4`}
        >
          <h2 className="text-sm font-black">Acessibilidade visual</h2>
          <p className={`mt-1 text-sm leading-relaxed ${styles.muted}`}>
            O NanaNutri possui modos visuais para melhorar a experiência de
            pessoas com diferentes percepções de cor.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
