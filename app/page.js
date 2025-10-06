
'use client';
import { useEffect } from 'react';
import Link from 'next/link';

function useReveal(){
  useEffect(()=>{
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('show');
      })
    }, {threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);
}

export default function Page(){
  useReveal();
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="dynamic-bg" />
        <div className="container py-28 relative">
          <h1 className="text-4xl md:text-5xl font-bold text-white max-w-4xl leading-tight reveal">
            Soluzioni d’investimento e piani pensione per <span className="text-blue-200">italiani all’estero</span>
          </h1>
          <p className="text-white/90 mt-6 text-lg md:text-xl max-w-3xl reveal">
            Piani internazionali sicuri, flessibili e fiscalmente efficienti per residenti in Medio Oriente, Asia, Africa e Sud America.
          </p>
          <div className="mt-8 reveal">
            <Link href="/contatti" className="btn-primary">Richiedi una consulenza</Link>
          </div>

          <div className="mt-14 card p-6 md:p-8 bg-white/90 backdrop-blur reveal">
            <p className="font-semibold mb-4">Partner & Provider</p>
            <div className="marquee">
              <div className="marquee-track">
                {['Global Custody','UCITS Funds','ETF Providers','Discretionary Mgt','Insurance Wrappers','Offshore Platforms','Trust Services'].map((t,i)=>(
                  <div key={i} className="px-6 py-3 rounded-xl border text-slate-700 bg-white/60">{t}</div>
                ))}
                {/* duplicate for seamless loop */}
                {['Global Custody','UCITS Funds','ETF Providers','Discretionary Mgt','Insurance Wrappers','Offshore Platforms','Trust Services'].map((t,i)=>(
                  <div key={'d'+i} className="px-6 py-3 rounded-xl border text-slate-700 bg-white/60">{t}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="h2 text-center reveal">Cosa facciamo</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {title:'Piani pensione internazionali',desc:'Soluzioni su misura per costruire la pensione anche vivendo all’estero, con benefici fiscali offshore.', href:'/servizi/piani-pensione-internazionali'},
              {title:'Investimenti Lump Sum',desc:'Portafogli gestiti attivamente per allocare liquidità importanti con controllo del rischio.', href:'/servizi/investimenti-lump-sum'},
              {title:'Piani di risparmio offshore',desc:'Accumulo disciplinato per famiglie expat con accesso a mercati globali.', href:'/servizi/piani-di-risparmio-offshore'}
            ].map((s,i)=>(
              <a key={i} href={s.href} className="card p-6 hover:shadow-lg transition reveal" style={{transitionDelay:`${i*60}ms`}}>
                <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 mb-4" />
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="text-slate-600 mt-2">{s.desc}</p>
                <span className="text-blue-700 font-semibold mt-4 inline-block">Scopri di più →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="dynamic-bg" />
        <div className="container py-20 relative">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="reveal">
              <h2 className="h2 text-white">Perché scegliere ItalAdvice</h2>
              <ul className="text-white/90 space-y-3">
                <li>• Focus su italiani espatriati in ME/Asia/Africa/Sud America</li>
                <li>• Efficienza fiscale grazie a strutture e wrapper offshore</li>
                <li>• Gestione professionale, piattaforme globali e custodia sicura</li>
                <li>• Reporting trasparente e assistenza continuativa</li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['AUM gestiti','€'],['Clienti seguiti','+'],['Anni di esperienza','+'],['Paesi serviti','+']].map((x,i)=>(
                <div key={i} className="glass rounded-2xl p-6 text-white reveal" style={{transitionDelay:`${i*60}ms`}}>
                  <div className="text-3xl font-bold">~</div>
                  <div className="opacity-80">{x[0]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="reveal">
              <h2 className="h2">Approccio</h2>
              <ol className="list-decimal pl-6 text-slate-700 space-y-2">
                <li>Analisi del profilo e degli obiettivi</li>
                <li>Proposta su misura con asset allocation e costi</li>
                <li>Implementazione, monitoraggio e report periodici</li>
              </ol>
            </div>
            <div className="reveal">
              <div className="card p-6">
                <h3 className="font-semibold mb-2">Domande frequenti</h3>
                <details className="border-b py-3">
                  <summary className="cursor-pointer font-medium">Come funziona la fiscalità nel mio Paese?</summary>
                  <p className="text-slate-600 mt-2">Non forniamo consulenza fiscale; progettiamo soluzioni di investimento con benefici tipici delle strutture offshore e collaboriamo con consulenti locali ove necessario.</p>
                </details>
                <details className="border-b py-3">
                  <summary className="cursor-pointer font-medium">Posso trasferire piani esistenti?</summary>
                  <p className="text-slate-600 mt-2">Valutiamo costi/benefici e proponiamo eventuale consolidamento su piattaforme più efficienti.</p>
                </details>
                <details className="py-3">
                  <summary className="cursor-pointer font-medium">Quali sono i costi?</summary>
                  <p className="text-slate-600 mt-2">Trasparenti e competitivi: piattaforma/custodia + gestione + eventuali wrapper assicurativi.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container text-center">
          <h2 className="h2 reveal">Pronto a iniziare?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto reveal">Parliamo dei tuoi obiettivi e costruiamo un piano coerente con la tua vita da expat.</p>
          <div className="mt-6 reveal"><a className="btn-primary" href="/contatti">Prenota una chiamata</a></div>
        </div>
      </section>
    </>
  )
}
