import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { chapters } from "../data/loasData";

export default function ChaptersSection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const chapter = chapters[activeChapter];

  return (
    <section id="chapters" ref={ref} className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-indigo-500/20 text-indigo-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            📚 Artigo por Artigo
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Capítulos da{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              LOAS
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Navegue pelos 6 capítulos com explicações simplificadas, 
            palavras-chave e dicas avançadas para cada artigo.
          </p>
        </motion.div>

        {/* Chapter Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {chapters.map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => {
                setActiveChapter(i);
                setExpandedArticle(null);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeChapter === i
                  ? `bg-gradient-to-r ${ch.color} text-white shadow-lg scale-105`
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <span>{ch.icon}</span>
              <span className="hidden sm:inline">Cap. {ch.number}</span>
              <span className="sm:hidden">{ch.number}</span>
            </button>
          ))}
        </motion.div>

        {/* Chapter Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Chapter Header */}
            <div className={`bg-gradient-to-r ${chapter.color} rounded-2xl p-6 mb-6 flex items-center gap-4`}>
              <div className="text-5xl">{chapter.icon}</div>
              <div>
                <div className="text-white/70 text-sm font-medium uppercase tracking-widest">
                  Capítulo {chapter.number}
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-black">{chapter.title}</h3>
                <div className="text-white/70 text-sm mt-1">
                  {chapter.articles.length} artigos principais
                </div>
              </div>
            </div>

            {/* Articles */}
            <div className="space-y-4">
              {chapter.articles.map((article, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition-all"
                >
                  {/* Article Header */}
                  <button
                    className="w-full flex items-center justify-between p-5 text-left"
                    onClick={() => setExpandedArticle(expandedArticle === idx ? null : idx)}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`${chapter.badgeColor} text-sm font-bold px-3 py-1 rounded-full`}>
                        {article.number}
                      </span>
                      <div>
                        <h4 className="text-white font-bold text-lg">{article.title}</h4>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {article.keywords.slice(0, 3).map((kw) => (
                            <span key={kw} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-md">
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedArticle === idx ? 180 : 0 }}
                      className="text-gray-400 text-xl ml-4 flex-shrink-0"
                    >
                      ▼
                    </motion.div>
                  </button>

                  {/* Article Detail */}
                  <AnimatePresence>
                    {expandedArticle === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="border-t border-gray-800 p-5 space-y-5">
                          {/* Original Text */}
                          <div className="bg-gray-800/50 rounded-xl p-4">
                            <div className="text-xs text-gray-500 uppercase font-semibold mb-2">📜 Texto Original (Resumido)</div>
                            <p className="text-gray-300 text-sm leading-relaxed">{article.content}</p>
                          </div>

                          {/* Simplified */}
                          <div className={`${chapter.bgLight} border ${chapter.border} rounded-xl p-4`}>
                            <div className={`text-xs ${chapter.textColor} uppercase font-semibold mb-2`}>
                              💡 Explicação Simplificada
                            </div>
                            <p className={`${chapter.textColor} text-sm leading-relaxed font-medium`}>
                              {article.simplified}
                            </p>
                          </div>

                          {/* Keywords */}
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold mb-2">🔑 Palavras-Chave</div>
                            <div className="flex flex-wrap gap-2">
                              {article.keywords.map((kw) => (
                                <span
                                  key={kw}
                                  className={`bg-gradient-to-r ${chapter.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Pro Tip */}
                          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                            <div className="text-amber-400 text-xs uppercase font-semibold mb-2">
                              🎓 Dica Avançada para Provas
                            </div>
                            <p className="text-amber-100 text-sm leading-relaxed">{article.tip}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
