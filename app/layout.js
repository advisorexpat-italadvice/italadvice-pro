
import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'ItalAdvice — Investimenti e piani pensione per italiani all’estero',
  description: 'Soluzioni internazionali e fiscalmente efficienti per italiani residenti in Medio Oriente, Asia, Africa e Sud America.'
};

export default function RootLayout({children}){
  return (
    <html lang="it">
      <body className="text-slate-800">
        <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
          <nav className="container h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-blue-800">ItalAdvice</Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/">Home</Link>
              <Link href="/servizi/piani-pensione-internazionali">Piani pensione</Link>
              <Link href="/servizi/investimenti-lump-sum">Lump Sum</Link>
              <Link href="/servizi/piani-di-risparmio-offshore">Risparmio</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contatti" className="btn-primary">Contatti</Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t mt-20">
          <div className="container py-10 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} ItalAdvice</p>
            <p>Italiani all’estero · Medio Oriente · Asia · Africa · Sud America</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
