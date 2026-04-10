import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ChaptersSection from "./components/ChaptersSection";
import BPCSection from "./components/BPCSection";
import SUASSection from "./components/SUASSection";
import PrinciplesSection from "./components/PrinciplesSection";
import TimelineSection from "./components/TimelineSection";
import TipsSection from "./components/TipsSection";
import QuizSection from "./components/QuizSection";
import Footer from "./components/Footer";
import { motion } from "framer-motion";

// Quick stats bar
function StatsBar() {
  const stats = [
    { icon: "🎯", label: "BPC", value: "1 Salário Mínimo/mês", color: "text-orange-400" },
    { icon: "👴", label: "Idoso", value: "65 anos ou mais", color: "text-blue-400" },
    { icon: "♿", label: "PCD", value: "Impedimento ≥ 2 anos", color: "text-purple-400" },
    { icon: "💵", label: "Renda", value: "< 1/4 do Salário Mínimo", color: "text-green-400" },
    { icon: "🏠", label: "CRAS", value: "Proteção Básica", color: "text-teal-400" },
    { icon: "🏥", label: "CREAS", value: "Proteção Especial", color: "text-rose-400" },
  ];

  return (
    <div className="bg-gray-900 border-b border-gray-800 overflow-hidden">
      <motion.div
        animate={{ x: [0, -1200] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 py-3 whitespace-nowrap"
      >
        {[...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <span className="text-lg">{stat.icon}</span>
            <span className="text-gray-500 text-sm">{stat.label}:</span>
            <span className={`${stat.color} text-sm font-bold`}>{stat.value}</span>
            <span className="text-gray-700 mx-2">|</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-gray-950 min-h-screen font-sans">
      <NavBar />
      <div id="hero">
        <Hero />
      </div>
      <StatsBar />
      <ChaptersSection />
      <BPCSection />
      <SUASSection />
      <PrinciplesSection />
      <TimelineSection />
      <TipsSection />
      <QuizSection />
      <Footer />
    </div>
  );
}
