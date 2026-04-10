import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { quizData } from "../data/loasData";

export default function QuizSection() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const question = quizData[current];

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    setShowExplanation(true);
    if (idx === question.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= quizData.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setShowExplanation(false);
  };

  const getScoreMessage = () => {
    const pct = (score / quizData.length) * 100;
    if (pct === 100) return { msg: "🏆 Perfeito! Você domina a LOAS!", color: "text-yellow-300" };
    if (pct >= 75) return { msg: "🎉 Ótimo! Você tem bom domínio da lei!", color: "text-green-300" };
    if (pct >= 50) return { msg: "📚 Razoável! Revise os pontos errados.", color: "text-blue-300" };
    return { msg: "💪 Continue estudando! Você vai chegar lá!", color: "text-orange-300" };
  };

  return (
    <section id="quiz" ref={ref} className="py-20 bg-gray-900">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-violet-500/20 text-violet-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🧠 Fixação de Conteúdo
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Quiz{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
              Interativo
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            {quizData.length} perguntas baseadas nos principais pontos da LOAS para provas e concursos.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Questão {current + 1} de {quizData.length}</span>
                  <span>Acertos: {score}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: `${(current / quizData.length) * 100}%` }}
                    animate={{ width: `${((current + 1) / quizData.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="bg-gray-800 border border-gray-700 rounded-3xl p-6 md:p-8 mb-4">
                <h3 className="text-white font-bold text-xl mb-6 leading-relaxed">
                  {question.question}
                </h3>

                <div className="space-y-3">
                  {question.options.map((option, idx) => {
                    let style = "bg-gray-700 border border-gray-600 text-gray-200 hover:bg-gray-600 hover:border-gray-500";
                    if (answered) {
                      if (idx === question.correct) {
                        style = "bg-green-500/20 border border-green-500 text-green-200";
                      } else if (idx === selected && idx !== question.correct) {
                        style = "bg-red-500/20 border border-red-500 text-red-200";
                      } else {
                        style = "bg-gray-700/50 border border-gray-600/50 text-gray-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        disabled={answered}
                        className={`w-full text-left px-5 py-4 rounded-xl font-medium text-sm transition-all ${style} ${
                          !answered ? "cursor-pointer" : "cursor-default"
                        }`}
                      >
                        <span className="font-black mr-3 opacity-60">
                          {String.fromCharCode(65 + idx)})
                        </span>
                        {option}
                        {answered && idx === question.correct && (
                          <span className="ml-2 text-green-400">✓</span>
                        )}
                        {answered && idx === selected && idx !== question.correct && (
                          <span className="ml-2 text-red-400">✗</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`rounded-2xl p-5 mb-4 ${
                      selected === question.correct
                        ? "bg-green-500/10 border border-green-500/30"
                        : "bg-red-500/10 border border-red-500/30"
                    }`}
                  >
                    <div className={`font-bold mb-2 ${selected === question.correct ? "text-green-300" : "text-red-300"}`}>
                      {selected === question.correct ? "✅ Correto!" : "❌ Incorreto!"}
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {answered && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleNext}
                  className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity"
                >
                  {current + 1 >= quizData.length ? "Ver Resultado 🏆" : "Próxima Questão →"}
                </motion.button>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gray-800 border border-gray-700 rounded-3xl p-8 text-center"
            >
              <div className="text-7xl mb-6">
                {score === quizData.length ? "🏆" : score >= quizData.length * 0.7 ? "🎉" : "📚"}
              </div>
              <h3 className={`text-3xl font-black mb-2 ${getScoreMessage().color}`}>
                {getScoreMessage().msg}
              </h3>
              <div className="text-6xl font-black text-white my-6">
                {score}/{quizData.length}
              </div>
              <div className="text-gray-400 text-lg mb-2">
                {Math.round((score / quizData.length) * 100)}% de acerto
              </div>

              {/* Score Bar */}
              <div className="h-4 bg-gray-700 rounded-full overflow-hidden mb-8 mx-auto max-w-xs">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(score / quizData.length) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
                />
              </div>

              {/* Performance breakdown */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <div className="text-green-300 font-black text-3xl">{score}</div>
                  <div className="text-gray-400 text-sm">Acertos</div>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="text-red-300 font-black text-3xl">{quizData.length - score}</div>
                  <div className="text-gray-400 text-sm">Erros</div>
                </div>
              </div>

              <button
                onClick={handleRestart}
                className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity"
              >
                🔄 Tentar Novamente
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
