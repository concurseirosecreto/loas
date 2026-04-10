import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const advancedTips = [
  {
    category: "🎯 Para Concursos",
    color: "from-violet-600 to-purple-600",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    text: "text-violet-300",
    tips: [
      "O BPC é frequentemente confundido com aposentadoria. Lembre: BPC não tem 13º salário nem pensão por morte.",
      "A composição PARITÁRIA dos Conselhos significa 50% poder público + 50% sociedade civil — nunca majoritária de nenhum lado.",
      "O critério de renda do BPC (1/4 SM) pode ser flexibilizado pela jurisprudência (STJ). Estude a Súmula 729 do STF.",
      "CRAS = Básica = Preventivo = PAIF. CREAS = Especial = Reparador = PAEFI. Essa relação cai muito em prova!",
      "Benefícios Eventuais (Art. 22) são de competência MUNICIPAL e ESTADUAL, não federal.",
    ],
  },
  {
    category: "📚 Para Estudantes de Serviço Social",
    color: "from-teal-600 to-emerald-600",
    bg: "bg-teal-500/10",
    border: "border-teal-500/30",
    text: "text-teal-300",
    tips: [
      "A LOAS rompeu com o paradigma da filantropia e caridade, instituindo a assistência como DIREITO e responsabilidade do Estado.",
      "O controle social não é apenas 'fiscalização' — é uma forma de democracia participativa garantida na lei (Art. 5º, II).",
      "A matricialidade sociofamiliar é o eixo estruturante do SUAS, não apenas da LOAS. Estude a PNAS 2004 como complemento.",
      "Vigilância socioassistencial (Art. 2º, II) é instrumento de proteção — identifica riscos no território ANTES de se tornarem danos.",
      "O CadÚnico (Art. 6º-F) é a porta de entrada para múltiplos programas sociais, não apenas o BPC.",
    ],
  },
  {
    category: "⚠️ Pegadinhas Clássicas",
    color: "from-rose-600 to-red-600",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    text: "text-rose-300",
    tips: [
      "ERRADO: 'O BPC é pago pelo INSS, portanto é previdenciário.' CERTO: O INSS apenas operacionaliza. O BPC é ASSISTENCIAL (não contributivo).",
      "ERRADO: 'Receber BPC impede outro membro de receber BPC.' CERTO: É possível 2 BPCs na mesma família; a renda de um não conta para o outro.",
      "ERRADO: 'Entidades com fins religiosos nunca são de assistência social.' CERTO: Podem ser, desde que sem fins lucrativos e com serviços regulamentados.",
      "ERRADO: 'O CNAS é o órgão que paga o BPC.' CERTO: CNAS é o Conselho Nacional — normatiza. Quem opera o BPC é o INSS.",
      "ERRADO: 'Assistência social é a mesma coisa que previdência social.' CERTO: São políticas distintas. Previdência = contributiva; Assistência = não contributiva.",
    ],
  },
  {
    category: "🗺️ Mapa Mental da Lei",
    color: "from-blue-600 to-indigo-600",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    tips: [
      "Cap. I: O QUE É — definição, objetivos e quem são as entidades (Arts. 1-3)",
      "Cap. II: POR QUAIS VALORES — princípios (Art. 4) e diretrizes (Art. 5)",
      "Cap. III: COMO SE ORGANIZA — SUAS, CRAS, CREAS, tipos de proteção (Arts. 6-9)",
      "Cap. IV: O QUE OFERECE — BPC, benefícios eventuais, serviços, programas (Arts. 20-26)",
      "Cap. V: COMO SE FINANCIA — FNAS, cofinanciamento, condições de repasse (Arts. 27-30)",
      "Cap. VI: DISPOSIÇÕES FINAIS — papel do MP, transitórias, vigência (Arts. 31-42)",
    ],
  },
];

export default function TipsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="tips" ref={ref} className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-rose-500/20 text-rose-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🎓 Estudo Avançado
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Dicas{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Avançadas
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Orientações para concursos, pegadinhas clássicas e mapa mental da lei completa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {advancedTips.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`${section.bg} border ${section.border} rounded-2xl p-6`}
            >
              <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${section.color} text-white text-sm font-bold px-4 py-2 rounded-xl mb-5`}>
                {section.category}
              </div>
              <ul className="space-y-3">
                {section.tips.map((tip, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.15 + j * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <span className={`${section.text} font-black text-lg mt-0.5 flex-shrink-0`}>
                      {j + 1}.
                    </span>
                    <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Seguridade Social Triangle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 bg-gray-900 border border-gray-800 rounded-3xl p-8"
        >
          <h3 className="text-white font-bold text-2xl mb-6 text-center">
            🔺 Triângulo da Seguridade Social — CF/88 Art. 194
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: "🏥",
                title: "SAÚDE",
                subtitle: "Art. 196 CF",
                color: "from-green-600 to-emerald-600",
                features: ["Universal", "Não contributiva", "Direito de todos", "SUS"],
                loas: false,
              },
              {
                icon: "⚖️",
                title: "ASSISTÊNCIA SOCIAL",
                subtitle: "Art. 203 CF / Lei 8.742/93",
                color: "from-purple-600 to-violet-600",
                features: ["Não contributiva", "Para quem precisa", "SUAS/CRAS/CREAS", "BPC"],
                loas: true,
              },
              {
                icon: "💼",
                title: "PREVIDÊNCIA SOCIAL",
                subtitle: "Art. 201 CF",
                color: "from-blue-600 to-indigo-600",
                features: ["Contributiva", "Para segurados", "INSS", "Aposentadoria/pensão"],
                loas: false,
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${item.color} rounded-2xl p-5 relative ${
                  item.loas ? "ring-4 ring-yellow-400/50" : ""
                }`}
              >
                {item.loas && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 text-xs font-black px-3 py-0.5 rounded-full">
                    ← LOAS regula
                  </div>
                )}
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-white font-black text-lg mb-1">{item.title}</h4>
                <div className="text-white/60 text-xs mb-3">{item.subtitle}</div>
                <ul className="space-y-1">
                  {item.features.map((f, j) => (
                    <li key={j} className="text-white/80 text-sm flex items-center gap-2">
                      <span className="w-1 h-1 bg-white/50 rounded-full" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            💡 <strong className="text-gray-300">Diferença crucial:</strong> Previdência exige contribuição. Saúde e Assistência Social NÃO exigem.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
