import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function SUASSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="suas" ref={ref} className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-blue-500/20 text-blue-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🏛️ Art. 6º — Estrutura Operacional
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Sistema Único de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Assistência Social
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            O SUAS organiza toda a rede de proteção social brasileira. 
            Entenda sua estrutura, níveis e equipamentos.
          </p>
        </motion.div>

        {/* SUAS Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mb-12"
        >
          <img
            src="/images/suas-network.jpg"
            alt="Rede SUAS"
            className="w-full h-72 md:h-96 object-cover rounded-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent rounded-3xl" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-white font-black text-2xl md:text-3xl mb-2">
              SUAS — Sistema Único de Assistência Social
            </div>
            <p className="text-gray-300 text-sm md:text-base">
              Sistema descentralizado e participativo que integra toda a rede socioassistencial brasileira
            </p>
          </div>
        </motion.div>

        {/* CRAS vs CREAS */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* CRAS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-2xl">🏠</div>
              <div>
                <h3 className="text-emerald-300 font-black text-xl">CRAS</h3>
                <div className="text-emerald-400/70 text-sm">Centro de Referência de Assistência Social</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-emerald-500/10 rounded-xl p-3">
                <div className="text-emerald-300 font-semibold text-sm mb-1">🎯 Função</div>
                <p className="text-gray-300 text-sm">Proteção Social BÁSICA — caráter preventivo</p>
              </div>
              <div className="bg-emerald-500/10 rounded-xl p-3">
                <div className="text-emerald-300 font-semibold text-sm mb-1">📍 Localização</div>
                <p className="text-gray-300 text-sm">Áreas com maiores índices de vulnerabilidade social</p>
              </div>
              <div className="bg-emerald-500/10 rounded-xl p-3">
                <div className="text-emerald-300 font-semibold text-sm mb-1">👥 Público</div>
                <p className="text-gray-300 text-sm">Famílias em situação de vulnerabilidade (sem violação de direitos)</p>
              </div>
              <div className="bg-emerald-500/10 rounded-xl p-3">
                <div className="text-emerald-300 font-semibold text-sm mb-1">🔧 Serviço Principal</div>
                <p className="text-gray-300 text-sm">PAIF — Proteção e Atendimento Integral à Família</p>
              </div>
            </div>
            <div className="mt-4 bg-emerald-900/30 border border-emerald-700/40 rounded-xl p-3">
              <p className="text-emerald-300 text-xs font-medium">
                💡 <strong>Analogia:</strong> CRAS é como o "posto de saúde" — atendimento básico e preventivo da assistência social.
              </p>
            </div>
          </motion.div>

          {/* CREAS */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center text-2xl">🏥</div>
              <div>
                <h3 className="text-rose-300 font-black text-xl">CREAS</h3>
                <div className="text-rose-400/70 text-sm">Centro de Referência Especializado</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-rose-500/10 rounded-xl p-3">
                <div className="text-rose-300 font-semibold text-sm mb-1">🎯 Função</div>
                <p className="text-gray-300 text-sm">Proteção Social ESPECIAL — caráter reparador/interventivo</p>
              </div>
              <div className="bg-rose-500/10 rounded-xl p-3">
                <div className="text-rose-300 font-semibold text-sm mb-1">📍 Abrangência</div>
                <p className="text-gray-300 text-sm">Municipal, estadual ou regional (conforme demanda)</p>
              </div>
              <div className="bg-rose-500/10 rounded-xl p-3">
                <div className="text-rose-300 font-semibold text-sm mb-1">👥 Público</div>
                <p className="text-gray-300 text-sm">Famílias com direitos violados (violência, abandono, trabalho infantil)</p>
              </div>
              <div className="bg-rose-500/10 rounded-xl p-3">
                <div className="text-rose-300 font-semibold text-sm mb-1">🔧 Serviço Principal</div>
                <p className="text-gray-300 text-sm">PAEFI — Proteção e Atendimento Especializado a Famílias e Indivíduos</p>
              </div>
            </div>
            <div className="mt-4 bg-rose-900/30 border border-rose-700/40 rounded-xl p-3">
              <p className="text-rose-300 text-xs font-medium">
                💡 <strong>Analogia:</strong> CREAS é como o "pronto-socorro" — atendimento especializado para situações graves.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Protection Levels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8"
        >
          <h3 className="text-white font-bold text-xl mb-6 text-center">
            🏗️ Níveis de Proteção Social Especial
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-500 text-white text-xs font-black px-2 py-0.5 rounded">MÉDIA</span>
                <span className="text-amber-300 font-bold">Complexidade</span>
              </div>
              <p className="text-gray-300 text-sm mb-3">
                Famílias e indivíduos com direitos violados MAS com vínculos familiares e comunitários mantidos.
              </p>
              <div className="space-y-2">
                <div className="text-xs text-amber-400 font-semibold">Exemplos:</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Violência doméstica", "Trabalho infantil", "Abuso sexual", "Cumprimento de medidas socioeducativas em meio aberto"].map(ex => (
                    <span key={ex} className="bg-amber-500/10 text-amber-300 text-xs px-2 py-1 rounded-md">{ex}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded">ALTA</span>
                <span className="text-red-300 font-bold">Complexidade</span>
              </div>
              <p className="text-gray-300 text-sm mb-3">
                Famílias e indivíduos com vínculos familiares ROMPIDOS ou fragilizados. Exige atendimento integral.
              </p>
              <div className="space-y-2">
                <div className="text-xs text-red-400 font-semibold">Exemplos:</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Abrigos e albergues", "Casas de passagem", "Casas-lar", "Famílias acolhedoras", "Crianças em situação de rua"].map(ex => (
                    <span key={ex} className="bg-red-500/10 text-red-300 text-xs px-2 py-1 rounded-md">{ex}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Federative Responsibilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-4"
        >
          {[
            {
              level: "União 🇧🇷",
              color: "from-blue-600 to-indigo-600",
              bg: "bg-blue-500/10",
              border: "border-blue-500/30",
              text: "text-blue-300",
              responsibilities: [
                "Formula a Política Nacional",
                "Coordena e regula o SUAS",
                "Gere o FNAS",
                "Cofinanciamento nacional",
                "Concede e mantém o BPC",
              ],
            },
            {
              level: "Estados 🗺️",
              color: "from-teal-600 to-emerald-600",
              bg: "bg-teal-500/10",
              border: "border-teal-500/30",
              text: "text-teal-300",
              responsibilities: [
                "Coordenam ações estaduais",
                "Apoiam municípios menores",
                "Cofinanciamento estadual",
                "Gerem serviços regionais",
                "Monitoramento e avaliação",
              ],
            },
            {
              level: "Municípios 🏘️",
              color: "from-orange-600 to-amber-600",
              bg: "bg-orange-500/10",
              border: "border-orange-500/30",
              text: "text-orange-300",
              responsibilities: [
                "Executam os serviços",
                "Mantêm CRAS e CREAS",
                "Gerem fundo municipal",
                "Mantêm conselho municipal",
                "Elaboram plano de assistência",
              ],
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className={`${item.bg} border ${item.border} rounded-2xl p-5`}
            >
              <div className={`text-lg font-black ${item.text} mb-4`}>{item.level}</div>
              <ul className="space-y-2">
                {item.responsibilities.map((r, j) => (
                  <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className={`${item.text} mt-0.5`}>•</span>
                    {r}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
