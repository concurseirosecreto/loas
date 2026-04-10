import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { principlesData, guidelinesData, keyConceptsData } from "../data/loasData";

export default function PrinciplesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="principles" ref={ref} className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-emerald-500/20 text-emerald-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ⚖️ Arts. 4º e 5º
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Princípios &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Diretrizes
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Os valores que norteiam a assistência social e as regras de organização do sistema.
          </p>
        </motion.div>

        {/* Mnemonic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-2xl p-6 mb-10 text-center"
        >
          <div className="text-4xl mb-3">🧠</div>
          <h3 className="text-amber-300 font-bold text-xl mb-3">
            Mnemônico dos 5 Princípios (Art. 4º)
          </h3>
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {["S — Supremacia", "U — Universalização", "D — Dignidade", "I — Igualdade", "D — Divulgação"].map((item, i) => (
              <span key={i} className="bg-amber-500/20 text-amber-200 font-bold text-lg px-4 py-2 rounded-xl">
                {item}
              </span>
            ))}
          </div>
          <p className="text-amber-200/70 text-sm">
            Lembre: <strong className="text-amber-300">"SUDID"</strong> — os 5 princípios que você JAMAIS pode esquecer em provas!
          </p>
        </motion.div>

        {/* Principles Grid */}
        <h3 className="text-white font-bold text-2xl mb-6 text-center">
          📌 Princípios — Art. 4º
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
          {principlesData.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-5 text-center hover:scale-105 transition-transform"
            >
              <div className={`w-12 h-12 ${p.color} rounded-xl flex items-center justify-center text-2xl mx-auto mb-3`}>
                {p.icon}
              </div>
              <div className="bg-gray-700 text-white text-xs font-black px-2 py-0.5 rounded-full inline-block mb-2">
                {p.number}
              </div>
              <h4 className="text-white font-bold mb-2 text-sm">{p.title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Guidelines */}
        <h3 className="text-white font-bold text-2xl mb-6 text-center">
          🧭 Diretrizes — Art. 5º
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {guidelinesData.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 1 ? 0 : i === 0 ? -30 : 30, y: i === 1 ? -20 : 0 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-6 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 ${d.color}`} />
              <div className={`w-14 h-14 ${d.color} rounded-2xl flex items-center justify-center text-3xl mb-4`}>
                {d.icon}
              </div>
              <div className="text-gray-500 text-xs font-bold uppercase mb-1">Diretriz {d.number}</div>
              <h4 className="text-white font-black text-xl mb-3">{d.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{d.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-white font-bold text-2xl mb-6 text-center">
            🔍 Conceitos-Chave para Entender a LOAS
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {keyConceptsData.map((concept, i) => (
              <div
                key={i}
                className="bg-gray-800 border border-gray-700 rounded-2xl p-6 flex gap-4"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${concept.color} rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}>
                  {concept.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-lg mb-2">{concept.title}</h4>
                  <p className="text-gray-400 text-sm mb-3">{concept.description}</p>
                  <ul className="space-y-1">
                    {concept.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                        <span className="text-emerald-400 mt-0.5">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Family Protection Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 relative rounded-3xl overflow-hidden"
        >
          <img
            src="/images/family-protection.jpg"
            alt="Proteção Familiar"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-transparent flex items-center">
            <div className="p-8 max-w-md">
              <h3 className="text-white font-black text-2xl mb-3">A Família como Centro</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                A LOAS coloca a família como unidade fundamental de proteção social. 
                Toda a rede SUAS é organizada para fortalecer, proteger e garantir os 
                direitos das famílias brasileiras em situação de vulnerabilidade.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
