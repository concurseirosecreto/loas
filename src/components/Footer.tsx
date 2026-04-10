export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">⚖️</span>
              <div>
                <div className="text-white font-black text-xl">LOAS</div>
                <div className="text-gray-500 text-sm">Lei 8.742, de 7 de dezembro de 1993</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sistematização visual e didática da Lei Orgânica da Assistência Social. 
              Material de estudo para concursos, graduação e prática profissional.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">📚 Capítulos</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Cap. I — Definições e Objetivos (Arts. 1-3)</li>
              <li>Cap. II — Princípios e Diretrizes (Arts. 4-5)</li>
              <li>Cap. III — Organização e Gestão/SUAS (Arts. 6-9)</li>
              <li>Cap. IV — Benefícios e Serviços (Arts. 20-26)</li>
              <li>Cap. V — Financiamento (Arts. 27-30)</li>
              <li>Cap. VI — Disposições Finais (Arts. 31-42)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">🔗 Referências Legais</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Lei nº 8.742/1993 — LOAS Original</li>
              <li>Lei nº 12.435/2011 — Institui o SUAS</li>
              <li>Lei nº 14.176/2021 — Auxílio-Inclusão</li>
              <li>CF/88 — Arts. 194, 203 e 204</li>
              <li>NOB/SUAS — Norma Operacional Básica</li>
              <li>PNAS 2004 — Política Nacional de Assistência Social</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              Material didático de estudo. Consulte sempre o texto oficial no Planalto.gov.br.
            </p>
            <div className="flex gap-3">
              <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-full">SUAS</span>
              <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-full">BPC</span>
              <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-full">Assistência Social</span>
              <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-full">CRAS / CREAS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
