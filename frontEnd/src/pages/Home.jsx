import Header from "../components/Header";
import SectionCard from "../components/SectionCard";
import Footer from "../components/Footer";



export default function Home({
  darkMode,
  setDarkMode
}) {
  const sections = [
    {
      title: "🥗 Introdução à Nutrição",
      levels: [
      { number: 1, completed: true }, //depois o true e false virá do banco de dados, indicando o progresso do usuário
      { number: 2, completed: true },
      { number: 3, completed: false }
      ]
    },
    {
      title: "🍎 Alimentação Saudável",
      levels: [
        { number: 1, completed: false }, 
        { number: 2, completed: false },
        { number: 3, completed: false }
      ]
    },
    {
      title: "💧 Hidratação",
      levels: [
        { number: 1, completed: false },
        { number: 2, completed: false },
        { number: 3, completed: false }
      ]
    },
    {
      title: "🏃 Hábitos Saudáveis",
      levels: [
        { number: 1, completed: false },
        { number: 2, completed: false },
        { number: 3, completed: false }
      ]
    }
  ];

  return (
    <div
        className={`
            min-h-screen
            transition-colors
            duration-500

        ${
        darkMode
            ? "bg-zinc-950 text-zinc-100"
            : "bg-zinc-100 text-zinc-900"
        }
        `}
    >
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="px-4 py-8 max-w-md mx-auto flex flex-col items-center">
        {sections.map((section) => (
            <SectionCard
                key={section.title}
                title={section.title}
                levels={section.levels}
            />
        ))}
    </main>

      <Footer />
    </div>
  );
}