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
        {
            id: 1,
            number: 1,
            completed: true,
            title: "Carboidratos",
            description: "Os carboidratos são a principal fonte de energia do corpo."
        },
        {
            id: 2,
            number: 2,
            completed: true,
            title: "Proteínas",
            description: "As proteínas ajudam na construção e manutenção dos músculos."
        },
        {
            id: 3,
            number: 3,
            completed: false,
            title: "Lipídios",
            description: "Os lipídios fornecem energia e participam de diversas funções do organismo."
        }
     ]
    },
    {
      title: "🍎 Alimentação Saudável",
      levels: [
        {
            id: 4,
            number: 1,
            completed: false,
            title: "Carboidratos",
            description: "Os carboidratos são a principal fonte de energia do corpo."
        },
        {
            id: 5,
            number: 2,
            completed: false,
            title: "Proteínas",
            description: "As proteínas ajudam na construção e manutenção dos músculos."
        },
        {
            id: 6,
            number: 3,
            completed: false,
            title: "Lipídios",
            description: "Os lipídios fornecem energia e participam de diversas funções do organismo."
        }
     ]
    },
    {
      title: "💧 Hidratação",
      levels: [
        {
            id: 7,
            number: 1,
            completed: false,
            title: "Carboidratos",
            description: "Os carboidratos são a principal fonte de energia do corpo."
        },
        {
            id: 8,
            number: 2,
            completed: false,
            title: "Proteínas",
            description: "As proteínas ajudam na construção e manutenção dos músculos."
        },
        {
            id: 9,
            number: 3,
            completed: false,
            title: "Lipídios",
            description: "Os lipídios fornecem energia e participam de diversas funções do organismo."
        }
     ]
    },
    {
      title: "🏃 Hábitos Saudáveis",
      levels: [
        {
            id: 10,
            number: 1,
            completed: false,
            title: "Carboidratos",
            description: "Os carboidratos são a principal fonte de energia do corpo."
        },
        {
            id: 11,
            number: 2,
            completed: false,
            title: "Proteínas",
            description: "As proteínas ajudam na construção e manutenção dos músculos."
        },
        {
            id: 12,
            number: 3,
            completed: false,
            title: "Lipídios",
            description: "Os lipídios fornecem energia e participam de diversas funções do organismo."
        }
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
                darkMode={darkMode}
            />
        ))}
    </main>

      <Footer />
    </div>
  );
}