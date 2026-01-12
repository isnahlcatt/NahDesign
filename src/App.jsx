import React, { useState } from 'react'

const SAMPLE_PRODUCTS = [
  { id: 'nah-001', title: 'Mandala da Calmaria', priceBRL: 39, emotion: 'Calma', image: 'https://images.unsplash.com/photo-1503264116251-35a269479413?w=1000&q=80' },
  { id: 'nah-002', title: 'Aurora Interior', priceBRL: 49, emotion: 'Esperança', image: 'https://images.unsplash.com/photo-1504198458649-3128b932f49b?w=1000&q=80' },
  { id: 'nah-003', title: 'Luz em Trança', priceBRL: 29, emotion: 'Foco', image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=1000&q=80' },
  { id: 'nah-004', title: 'Respira — Expira', priceBRL: 39, emotion: 'Alívio', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&q=80' },
  { id: 'nah-005', title: 'Chama Criativa', priceBRL: 59, emotion: 'Inspiração', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=80' },
  { id: 'nah-006', title: 'Orvalho Matinal', priceBRL: 35, emotion: 'Serenidade', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1000&q=80' },
  { id: 'nah-007', title: 'Círculo da Gratidão', priceBRL: 45, emotion: 'Gratidão', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1000&q=80' },
  { id: 'nah-008', title: 'Véu das Estrelas', priceBRL: 55, emotion: 'Maravilha', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000&q=80' },
  { id: 'nah-009', title: 'Semente do Sol', priceBRL: 25, emotion: 'Energia', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000&q=80' },
  { id: 'nah-010', title: 'Ponte Interior', priceBRL: 65, emotion: 'Integração', image: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=1000&q=80' }
]

export default function App(){
  const [products] = useState(SAMPLE_PRODUCTS)
  const [selected, setSelected] = useState(null)
  const [showGratitude, setShowGratitude] = useState(false)

  function addToCart(product){
    // Replace this with Gumroad link or integration.
    // For now, opening a Gumroad placeholder URL.
    const gumroadUrl = 'https://gumroad.com/nahdesign'
    window.open(gumroadUrl, '_blank', 'noopener')
    setSelected(product)
    setShowGratitude(true)
    setTimeout(()=>setShowGratitude(false),4200)
  }

  return (
    <div className="min-h-screen antialiased">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">NahDesign</h1>
          <p className="text-sm text-gray-500">Arte que desperta · Beleza que prospera</p>
        </div>
        <nav className="flex items-center gap-4">
          <a href="#shop" className="text-sm hover:underline">Loja</a>
          <a href="#about" className="text-sm hover:underline">Sobre</a>
          <a href="#contact" className="text-sm hover:underline">Contato</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
          <div>
            <h2 className="text-4xl font-serif mb-4">Arte com propósito e presença</h2>
            <p className="text-gray-600 mb-4">Ilustrações digitais que elevam energia, convidam à reflexão e embelezam espaços. Cada peça traz um tema emocional que apoia sua jornada.</p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Downloads em alta resolução (300dpi)</li>
              <li>• Uso pessoal e prints — licença personalizada disponível</li>
              <li>• Transferível para produtos físicos (camisas & canecas em breve)</li>
            </ul>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={products[0].image} alt={products[0].title} className="w-full h-72 object-cover" />
          </div>
        </section>

        <section id="shop" className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Loja — Ilustrações Digitais</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p=>(
              <article key={p.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="relative">
                  <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
                  <div className="absolute top-3 left-3 bg-white/70 text-xs px-2 py-1 rounded">{p.emotion}</div>
                </div>
                <div className="p-4">
                  <h4 className="font-medium">{p.title}</h4>
                  <p className="text-sm text-gray-500 my-2">Preço: R${p.priceBRL} (download)</p>
                  <div className="flex gap-2">
                    <button onClick={()=>setSelected(p)} className="flex-1 border border-gray-200 px-3 py-2 rounded text-sm hover:bg-gray-50">Ver</button>
                    <button onClick={()=>addToCart(p)} className="bg-gradient-to-r from-purple-400 to-yellow-300 px-3 py-2 rounded text-sm font-semibold">Comprar</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Sobre NahDesign</h3>
          <p className="text-gray-600">NahDesign nasceu da convicção de que a arte pode ser prática, espiritual e economicamente sustentável. Cada obra nasce de um desejo ardente de compartilhar beleza e significado.</p>
        </section>

        <section id="contact" className="mb-12">
          <h3 className="text-2xl font-semibold mb-4">Contato</h3>
          <p className="text-gray-600 mb-4">Quer falar sobre parcerias, encomendas ou licenças? Envie um e-mail para <a href="mailto:contato.nahdesign@gmail.com" className="text-purple-600">contato.nahdesign@gmail.com</a></p>
        </section>

      </main>

      <footer className="bg-white border-t py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">© {new Date().getFullYear()} NahDesign — Arte, propósito e prosperidade.</p>
          </div>
          <div className="text-sm text-gray-500">Pagamento seguro · Direitos autorais protegidos</div>
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full overflow-hidden">
            <div className="p-4 flex items-start gap-4">
              <img src={selected.image} alt={selected.title} className="w-36 h-36 object-cover rounded" />
              <div className="flex-1">
                <h4 className="text-lg font-semibold">{selected.title}</h4>
                <p className="text-sm text-gray-600 my-2">Emoção: {selected.emotion}</p>
                <p className="text-sm text-gray-700 mb-4">Preço: R${selected.priceBRL} · Download digital</p>
                <div className="flex gap-2">
                  <button onClick={()=>addToCart(selected)} className="bg-gradient-to-r from-purple-400 to-yellow-300 px-4 py-2 rounded font-semibold">Comprar</button>
                  <button onClick={()=>setSelected(null)} className="px-4 py-2 border rounded">Fechar</button>
                </div>
                <p className="text-xs text-gray-400 mt-3">Integração: botão abre Gumroad (placeholder).</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showGratitude && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-white/0 p-6 rounded-lg flex flex-col items-center animate-fade-in">
            <div className="p-6 rounded-full shadow-xl bg-gradient-to-br from-purple-300 to-yellow-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c1.657 0 3-1.567 3-3.5S13.657 1 12 1 9 2.567 9 4.5 10.343 8 12 8zM6 12c0-1.657 1.567-3 3.5-3S13 10.343 13 12s-1.567 3-3.5 3S6 13.657 6 12zM18 12c0-1.657 1.567-3 3.5-3S25 10.343 25 12s-1.567 3-3.5 3S18 13.657 18 12z" />
              </svg>
            </div>
            <div className="mt-4 text-center">
              <h4 className="text-xl font-semibold">Gratidão — Compra realizada</h4>
              <p className="text-sm text-gray-700">{selected.title} agora faz parte do seu mundo. Um pequeno presente digital está a caminho.</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`@keyframes fadeInUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } .animate-fade-in { animation: fadeInUp 0.5s ease-out; }`}</style>
    </div>
  )
}
