
export const metadata = { title: `Piani pensione internazionali per italiani all’estero — ItalAdvice`, description: `Costruisci e proteggi il tuo reddito futuro con soluzioni pensionistiche internazionali sicure, flessibili e con benefici fiscali tipici delle strutture offshore.` };
export default function Page(){
  return (
    <div className="section">
      <div className="container">
        <h1 className="text-3xl font-bold mb-3">Piani pensione internazionali per italiani all’estero</h1>
        <p className="text-slate-700 max-w-3xl">Costruisci e proteggi il tuo reddito futuro con soluzioni pensionistiche internazionali sicure, flessibili e con benefici fiscali tipici delle strutture offshore.</p>

        <div className="grid md:grid-cols-3 gap-8 items-start mt-8">
          <div className="md:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-3">Vantaggi principali</h2>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li>Efficienza fiscale tramite strutture offshore</li>
                <li>Gestione professionale e accesso a mercati globali</li>
                <li>Flessibilità di versamenti/prelievi adatta alla vita da expat</li>
                <li>Trasparenza dei costi e reportistica chiara</li>
              </ul>
            </div>
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-3">Per chi è indicato</h2>
              <p className="text-slate-700">Italiani residenti in Medio Oriente, Asia, Africa e Sud America che desiderano costruire e ottimizzare il patrimonio con soluzioni internazionali.</p>
            </div>
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-3">Come lavoriamo</h2>
              <ol className="list-decimal pl-6 space-y-2 text-slate-700">
                <li>Analisi profilo, obiettivi e orizzonte temporale</li>
                <li>Proposta su misura con asset allocation e costi</li>
                <li>Implementazione con monitoring periodico</li>
              </ol>
            </div>
          </div>
          <aside className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Parla con noi</h3>
              <p className="text-slate-700 mb-4">Richiedi una consulenza personalizzata per valutare la soluzione adatta a te.</p>
              <a href="/contatti" className="text-blue-700 font-semibold">Contattaci →</a>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold mb-2">FAQ rapide</h3>
              <ul className="list-disc pl-6 text-slate-700 space-y-1">
                <li>Come funziona la fiscalità nel paese di residenza?</li>
                <li>Posso trasferire piani esistenti in questi strumenti?</li>
                <li>Quali sono i costi e le penali di uscita?</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
