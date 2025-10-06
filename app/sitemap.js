
export default function sitemap(){
  const base='https://italadvice.com'
  return [
    {url: base+'/', lastModified:new Date()},
    {url: base+'/servizi/piani-pensione-internazionali', lastModified:new Date()},
    {url: base+'/servizi/investimenti-lump-sum', lastModified:new Date()},
    {url: base+'/servizi/piani-di-risparmio-offshore', lastModified:new Date()},
    {url: base+'/blog', lastModified:new Date()},
    {url: base+'/contatti', lastModified:new Date()},
  ]
}
