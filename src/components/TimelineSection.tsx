import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { timelineData } from "../data/loasData";

export default function TimelineSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="timeline" ref={ref} className="py-20 bg-gray-950">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-pink-500/20 text-pink-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            📅 Evolução Histórica
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Linha do{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">
              Tempo
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Como a assistência social evoluiu no Brasil — da Constituição de 1988 até hoje.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-700 hidden md:block" />

          <div className="space-y-8">
            {timelineData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`flex items-center gap-4 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`inline-block bg-gray-800 border ${
                      item.highlight ? "border-yellow-500/50" : "border-gray-700"
                    } rounded-2xl p-5 ${item.highlight ? "shadow-2xl shadow-yellow-500/10" : ""}`}
                  >
                    {item.highlight && (
                      <div className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-300 text-xs font-bold px-2 py-0.5 rounded-full mb-2">
                        ⭐ Marco Principal
                      </div>
                    )}
                    <div className="text-white font-black text-lg">{item.event}</div>
                    <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                  </div>
                </div>

                {/* Year Badge - Center */}
                <div className="flex-shrink-0 z-10">
                  <div
                    className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center shadow-lg`}
                  >
                    <span className="text-white font-black text-sm">{item.year}</span>
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Context Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
        >
          <h3 className="text-blue-300 font-bold text-lg mb-4 flex items-center gap-2">
            <span>🔑</span> Contexto para Entender a LOAS
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Por que 1993?",
                text: "A Constituição de 1988 criou o direito, mas precisava de regulamentação. A LOAS veio 5 anos depois para OPERACIONALIZAR o que a CF determinou.",
              },
              {
                title: "A CF/88 como base",
                text: "Art. 203 da CF: 'A assistência social será prestada a quem dela necessitar'. Art. 204: estabelece as diretrizes. A LOAS regulamenta esses artigos.",
              },
              {
                title: "Lei 12.435/2011",
                text: "A maior reforma da LOAS. Incorporou o SUAS formalmente, criou CRAS e CREAS na lei, definiu os tipos de proteção social e atualizou o BPC.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-blue-500/10 rounded-xl p-4">
                <h4 className="text-blue-200 font-bold text-sm mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
