import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { bpcCriteriaData } from "../data/loasData";

export default function BPCSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="bpc" ref={ref} className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            💰 Art. 20 — O Benefício Mais Importante
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            BPC — Benefício de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
              Prestação Continuada
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            O principal benefício da LOAS. Entenda quem tem direito, como calcular e quais são as pegadinhas.
          </p>
        </motion.div>

        {/* Big Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-8 mb-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <img
              src="/images/bpc-benefit.jpg"
              alt="BPC Benefício"
              className="w-48 h-48 object-cover rounded-2xl mx-auto mb-6 shadow-2xl"
            />
            <div className="text-6xl md:text-8xl font-black text-white mb-2">1 SM</div>
            <div className="text-white/80 text-xl font-medium">por mês, garantido</div>
            <div className="mt-4 flex flex-wrap gap-3 justify-center">
              <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full">
                👴 Idoso 65+
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full">
                ♿ Pessoa com Deficiência
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full">
                💵 Renda per capita &lt; 1/4 SM
              </span>
            </div>
          </div>
        </motion.div>

        {/* Criteria Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Quem tem direito */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
          >
            <h3 className="text-blue-300 font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-sm">👤</span>
              Quem Pode Requerer
            </h3>
            <div className="space-y-3">
              {bpcCriteriaData.who.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-blue-500/10 rounded-xl p-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-blue-100 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Condições */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-6"
          >
            <h3 className="text-purple-300 font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-sm">📋</span>
              Condições Obrigatórias
            </h3>
            <div className="space-y-3">
              {bpcCriteriaData.conditions.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-purple-500/10 rounded-xl p-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-purple-100 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Inclui */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6"
          >
            <h3 className="text-green-300 font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-sm">✅</span>
              O que o BPC INCLUI
            </h3>
            <div className="space-y-3">
              {bpcCriteriaData.included.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-green-500/10 rounded-xl p-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-green-100 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Não inclui */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6"
          >
            <h3 className="text-red-300 font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-sm">🚫</span>
              O que o BPC NÃO INCLUI
            </h3>
            <div className="space-y-3">
              {bpcCriteriaData.notIncluded.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-red-500/10 rounded-xl p-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-red-100 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Calculation Example */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl p-6"
        >
          <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
            🧮 Como Calcular a Renda Per Capita (Exemplo Prático)
          </h3>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-700 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
              <div className="text-gray-400 text-sm mb-1">Família com</div>
              <div className="text-white font-black text-2xl">4 membros</div>
            </div>
            <div className="bg-gray-700 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">💵</div>
              <div className="text-gray-400 text-sm mb-1">Renda total</div>
              <div className="text-white font-black text-2xl">R$ 440</div>
            </div>
            <div className="bg-amber-500/20 border border-amber-500/40 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🧮</div>
              <div className="text-amber-400 text-sm mb-1">Renda per capita</div>
              <div className="text-amber-300 font-black text-2xl">R$ 110</div>
            </div>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
            <p className="text-green-300 font-medium">
              ✅ <strong>Resultado:</strong> Se 1/4 do SM = R$ 330 (ex.), então R$ 110 &lt; R$ 330. 
              Esta família <strong>atende ao critério de renda</strong> para o BPC!
            </p>
          </div>
          <div className="mt-4 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
            <p className="text-amber-200 text-sm">
              ⚠️ <strong>Atenção para provas:</strong> O §11 do Art. 20 estabelece que a renda 
              proveniente de outro BPC recebido por membro da mesma família NÃO é contada 
              no cálculo da renda per capita para um segundo BPC!
            </p>
          </div>
        </motion.div>

        {/* Auxílio-Inclusão */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 bg-gradient-to-r from-violet-900/50 to-indigo-900/50 border border-violet-500/30 rounded-2xl p-6"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">🚀</div>
            <div>
              <h3 className="text-violet-300 font-bold text-lg mb-2">
                Auxílio-Inclusão (Art. 26-A) — Lei 14.176/2021
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Novidade importante! Para incentivar a inclusão de PCDs no mercado de trabalho, 
                foi criado o Auxílio-Inclusão: quem recebe BPC e consegue um emprego formal 
                recebe <strong className="text-violet-300">50% do valor do BPC</strong> durante o período de emprego. 
                O BPC fica suspenso mas não cancelado. Se o emprego acabar, o BPC é restaurado.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="bg-violet-500/20 text-violet-300 text-xs font-bold px-3 py-1 rounded-full">50% do BPC</span>
                <span className="bg-violet-500/20 text-violet-300 text-xs font-bold px-3 py-1 rounded-full">Apenas PCD</span>
                <span className="bg-violet-500/20 text-violet-300 text-xs font-bold px-3 py-1 rounded-full">Emprego formal</span>
                <span className="bg-violet-500/20 text-violet-300 text-xs font-bold px-3 py-1 rounded-full">BPC suspenso (não cancelado)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
