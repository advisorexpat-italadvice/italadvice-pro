
export const metadata = { title: 'Contatti — ItalAdvice' };
export default function Page(){
  return (
    <div className="container section">
      <h1 className="text-3xl font-bold mb-6">Contatti</h1>
      <form className="grid md:grid-cols-2 gap-6 max-w-3xl" action="https://formspree.io/f/INSERISCI_TUO_CODICE" method="POST">
        <input className="border rounded-xl p-3" name="name" placeholder="Nome e Cognome" required/>
        <input className="border rounded-xl p-3" name="email" type="email" placeholder="Email" required/>
        <input className="border rounded-xl p-3 md:col-span-2" name="country" placeholder="Paese di residenza"/>
        <textarea className="border rounded-xl p-3 md:col-span-2" rows={6} name="message" placeholder="Messaggio" required />
        <button className="btn-primary md:col-span-2 w-fit" type="submit">Invia richiesta</button>
      </form>
    </div>
  )
}
