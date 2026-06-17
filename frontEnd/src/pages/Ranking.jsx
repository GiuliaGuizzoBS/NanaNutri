import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import RankingPodium from "../components/RankingPodium";
import { useAccessibility } from "../context/useAccessibility";

export default function Ranking() {
  const { styles } = useAccessibility();

  return (
    <div className={`min-h-screen transition-colors duration-500 ${styles.page}`}>
      <Header />
      <main className="mx-auto max-w-md px-4 py-8">
        <RankingPodium />
      </main>
      <Footer />
      <Navbar />
    </div>
  );
}
