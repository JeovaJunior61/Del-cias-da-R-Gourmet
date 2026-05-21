'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Clock, 
  Heart, 
  Truck, 
  Instagram, 
  MessageCircle, 
  Menu, 
  X,
  MapPin,
  ChevronRight,
  Star
} from 'lucide-react';
import Image from 'next/image';

/**
 * Delícias da Rê Gourmet - Landing Page
 * Cores: Roxo Claro (#C77DFF), Lilás (#C8A2FF), Amarelo (#D4AF37)
 */

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const sections = [
    { id: 'inicio', label: 'Início' },
    { id: 'produtos', label: 'Produtos' },
    { id: 'diferenciais', label: 'Diferenciais' },
    { id: 'contato', label: 'Contato' },
  ];

  const scrollIntoView = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=600&auto=format&fit=crop',
      title: 'Bolos Artesanais',
      desc: 'Sabor que derrete na boca'
    },
    {
      url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop',
      title: 'Doces Finos',
      desc: 'Elegância em cada detalhe'
    },
    {
      url: 'https://images.unsplash.com/photo-1559622214-f8a9850965bb?q=80&w=600&auto=format&fit=crop',
      title: 'Sobremesas',
      desc: 'O toque final perfeito'
    },
    {
      url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop',
      title: 'Tortas Gourmet',
      desc: 'Receitas exclusivas da Rê'
    }
  ];

  return (
    <div className="min-h-screen selection:bg-[#C8A2FF] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 md:py-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollIntoView('inicio')}>
              <div className="w-10 h-10 bg-[#C77DFF] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#C77DFF]/30">
                <ShoppingBag size={24} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-gray-900">
                Delícias <span className="text-[#C77DFF]">da Rê</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollIntoView(s.id)}
                  className="text-gray-600 hover:text-[#C77DFF] font-medium transition-colors"
                >
                  {s.label}
                </button>
              ))}
              <a 
                href="https://instadelivery.com.br/deliciasdaregourmet"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#D4AF37] text-white px-6 py-2.5 rounded-full font-semibold shadow-md shadow-[#D4AF37]/20 hover:scale-105 transition-transform flex items-center gap-2"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </nav>

            {/* Mobile Nav Toggle */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 md:hidden shadow-xl"
            >
              <nav className="flex flex-col gap-4">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollIntoView(s.id)}
                    className="text-left text-lg font-medium text-gray-700 active:text-[#C77DFF]"
                  >
                    {s.label}
                  </button>
                ))}
                <a 
                  href="https://instadelivery.com.br/deliciasdaregourmet"
                  className="mt-4 bg-[#D4AF37] text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Pedir no WhatsApp
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative h-[100vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?q=80&w=2000&auto=format&fit=crop"
            alt="Cozinha Gourmet Background"
            fill
            className="object-cover transition-transform duration-[10s] hover:scale-110"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center">
            <div className="absolute inset-0 bg-[#C77DFF]/10 backdrop-none" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-sm font-bold mb-6">
              <Star size={14} fill="currentColor" />
              Sabor Incomparável
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Delícias feitas <br />
              <span className="text-[#C8A2FF]">com amor</span>, para momentos incríveis
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
              Deleite-se com o melhor delivery gourmet da região. Doces finos, tortas artesanais e sobremesas que contam histórias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#produtos"
                onClick={(e) => { e.preventDefault(); scrollIntoView('produtos'); }}
                className="bg-[#C77DFF] text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl shadow-[#C77DFF]/40 hover:bg-[#C8A2FF] transition-all text-center flex items-center justify-center gap-2 group"
              >
                Ver Cardápio
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://instadelivery.com.br/deliciasdaregourmet"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all text-center"
              >
                Saiba Mais
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section id="diferenciais" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Porque escolher a Rê?</h2>
            <div className="w-20 h-1.5 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Truck className="text-[#C77DFF]" size={40} />,
                title: "Entrega no Prazo",
                desc: "Sua felicidade não pode esperar. Garantimos agilidade e cuidado absoluto no transporte.",
                color: "bg-[#C77DFF]/10"
              },
              {
                icon: <Heart className="text-[#C8A2FF]" size={40} />,
                title: "Feito com Amor",
                desc: "Cada receita é preparada artesanalmente, com ingredientes selecionados e muito carinho.",
                color: "bg-[#C8A2FF]/10"
              },
              {
                icon: <Star className="text-[#D4AF37]" size={40} />,
                title: "Qualidade Gourmet",
                desc: "Sabor refinado e apresentação impecável. Transformamos sobremesas em arte.",
                color: "bg-[#D4AF37]/10"
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-8 rounded-3xl bg-white border border-gray-100 shadow-soft hover:shadow-xl transition-all group"
              >
                <div className={`w-20 h-20 ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Section */}
      <section id="produtos" className="py-24 bg-[#C77DFF]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-[#C77DFF] font-bold uppercase tracking-wider text-sm">Nosso Portfólio</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mt-2">Nossas Delícias</h2>
            </div>
            <a 
              href="https://instadelivery.com.br/deliciasdaregourmet"
              className="text-[#C77DFF] font-bold flex items-center gap-2 hover:gap-3 transition-all underline decoration-2 underline-offset-8"
            >
              Ver Menu Completo <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[400px] overflow-hidden rounded-3xl shadow-lg border-4 border-white"
              >
                <Image
                  src={img.url}
                  alt={img.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <h4 className="text-white text-xl font-bold mb-1">{img.title}</h4>
                  <p className="text-gray-300 text-sm">{img.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#C77DFF] rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center shadow-2xl shadow-[#C77DFF]/40">
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#D4AF37]/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8">E agora, qual vai ser a pedida?</h2>
              <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Sua sobremesa favorita está a apenas um clique de distância. Clique no botão abaixo e fale conosco agora mesmo pelo WhatsApp!
              </p>
              <a 
                href="https://instadelivery.com.br/deliciasdaregourmet"
                className="inline-flex items-center gap-3 bg-white text-[#C77DFF] px-12 py-5 rounded-full text-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                <MessageCircle size={24} />
                Pedir no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-gray-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-[#C77DFF] rounded-lg flex items-center justify-center text-white">
                  <ShoppingBag size={20} />
                </div>
                <span className="font-serif text-2xl font-bold tracking-tight">
                  Delícias <span className="text-[#C77DFF]">da Rê</span>
                </span>
              </div>
              <p className="text-gray-400 text-lg max-w-sm mb-8 leading-relaxed">
                Referência em delivery gourmet, unindo tradição artesanal com o refinamento que sua ocasião merece.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C77DFF] hover:border-[#C77DFF] transition-all">
                  <Instagram size={24} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all text-[#D4AF37] hover:text-white">
                  <MessageCircle size={24} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest text-sm">Institucional</h4>
              <ul className="space-y-4 text-gray-400">
                {sections.map(s => (
                  <li key={s.id}>
                    <button onClick={() => scrollIntoView(s.id)} className="hover:text-white transition-colors">{s.label}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest text-sm">Contato</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <MapPin size={20} className="text-[#C77DFF]" />
                  <span>São Paulo, SP - Brasil</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={20} className="text-[#C8A2FF]" />
                  <span>Seg-Sáb: 10h às 22h</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={20} className="text-[#D4AF37]" />
                  <span>WhatsApp Disponível</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
            <p>© 2024 Delícias da Rê Gourmet. Todos os direitos reservados.</p>
            <p>Desenvolvido com carinho para momentos incríveis.</p>
            <a 
              href="https://instadelivery.com.br/deliciasdaregourmet"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#C77DFF] flex items-center gap-2"
            >
              Plataforma: <span className="font-bold">InstaDelivery</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Styles for soft shadows and smooth fonts */}
      <style jsx global>{`
        .shadow-soft {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }
        ::selection {
          background: #C77DFF;
          color: white;
        }
      `}</style>
    </div>
  );
}
