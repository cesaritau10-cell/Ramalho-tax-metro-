'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  Battery, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Cpu, 
  Navigation,
  MessageCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';

const SERVICES = [
  {
    title: 'Taxímetros',
    description: 'Instalação oficial, manutenção e aferição periódica com selo de qualidade.',
    icon: Navigation,
  },
  {
    title: 'Baterias',
    description: 'Linha completa Moura, Zetta e Tudor com instalação rápida e garantia.',
    icon: Battery,
  },
  {
    title: 'Suspensão e Freios',
    description: 'Manutenção completa para sua segurança e conforto ao dirigir.',
    icon: Wrench,
  },
  {
    title: 'Escaneamento',
    description: 'Diagnóstico computadorizado de injeção eletrônica e sistemas do veículo.',
    icon: Cpu,
  },
  {
    title: 'Limpeza de Bicos',
    description: 'Melhore a performance e economia de combustível do seu motor.',
    icon: ShieldCheck,
  },
  {
    title: 'Peças Originais',
    description: 'Acessórios e componentes de reposição das melhores marcas do mercado.',
    icon: Navigation,
  },
];

const STATS = [
  { label: 'Anos de Experiência', value: '20+' },
  { label: 'Nota no Google', value: '4.9/5' },
  { label: 'Clientes Mensais', value: '200+' },
];

const PRODUCT_CATEGORIES = [
  {
    category: 'Cabeças de Impressão',
    items: [
      { name: 'Cabeça Térmica Gerapur', description: 'Alta durabilidade e impressão nítida.', price: 'Sob Consulta' },
      { name: 'Cabo Flat Impressora', description: 'Compatível com modelos padrão.', price: 'Sob Consulta' },
    ]
  },
  {
    category: 'Displays e Telas',
    items: [
      { name: 'Display LED Vermelho', description: 'Alta luminosidade para sol forte.', price: 'Sob Consulta' },
      { name: 'Película Polarizada', description: 'Proteção contra reflexos.', price: 'Sob Consulta' },
    ]
  },
  {
    category: 'Sensores e Conectores',
    items: [
      { name: 'Sensor de Velocidade', description: 'Precisão máxima na aferição.', price: 'Sob Consulta' },
      { name: 'Plugue 12V Reforçado', description: 'Conector de alimentação seguro.', price: 'Sob Consulta' },
    ]
  }
];

export default function Home() {
  const [formState, setFormState] = React.useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* WhatsApp Float */}
      <a 
        href="https://wa.me/5553981348844" 
        target="_blank"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl border border-slate-100 text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Dúvidas? Chame no WhatsApp!
        </span>
      </a>

      {/* Header / Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-rose-600 p-2 rounded-xl text-white shadow-lg shadow-rose-200">
              <Navigation size={22} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight uppercase leading-none">Ramalho</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Peças e Serviços</span>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-500 uppercase tracking-wider">
            <a href="#servicos" className="hover:text-rose-600 transition-colors">Serviços</a>
            <a href="#catalogo" className="hover:text-rose-600 transition-colors">Catálogo</a>
            <a href="#sobre" className="hover:text-rose-600 transition-colors">Sobre</a>
            <a href="#contato" className="hover:text-rose-600 transition-colors">Contato</a>
          </div>
          <div className="hidden sm:block">
            <a 
              href="tel:5553981348844" 
              className="text-slate-900 font-mono font-bold text-sm bg-slate-100 px-4 py-2 rounded-lg border border-slate-200"
            >
              (53) 98134-8844
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-rose-100 shadow-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></div>
              Oficina Credenciada Pelotas
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
              TECNOLOGIA <br/>
              PARA <span className="text-rose-600">TAXIS.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
              Especialistas em instalação de taxímetros e mecânica completa. O cuidado que seu instrumento de trabalho merece.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="https://wa.me/5553981348844" 
                target="_blank"
                className="bg-rose-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-rose-700 transition-all shadow-2xl shadow-rose-200 flex items-center justify-center gap-3"
              >
                Solicitar Orçamento <ChevronRight size={18} />
              </a>
              <a 
                href="#servicos" 
                className="bg-white border-2 border-slate-100 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-slate-200 transition-all flex items-center justify-center"
              >
                Conhecer Serviços
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] md:aspect-square w-full rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] border-4 border-white group">
              <Image
                src="https://picsum.photos/seed/taxi-service/1200/1200"
                alt="Workshop Ramalho"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <p className="font-display font-black text-4xl mb-2 italic">Pelotas, RS</p>
                <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Desde 2004 servindo você</p>
              </div>
            </div>
            
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Battery size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Destaque</p>
                  <p className="font-display font-black text-xl">Baterias Moura</p>
                  <div className="flex gap-1 mt-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-2 h-2 rounded-full bg-rose-500"></div>)}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-12">
           <div className="flex items-center gap-4">
              <div className="w-12 h-0.5 bg-rose-600"></div>
              <p className="font-display font-black text-xl italic uppercase tracking-tighter">O Parceiro do Taxista</p>
           </div>
           <div className="flex flex-wrap gap-12 md:gap-20">
              {STATS.map((s, i) => (
                <div key={i}>
                  <p className="font-display font-black text-5xl mb-1 tracking-tighter">{s.value}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{s.label}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div>
              <h2 className="font-display text-5xl font-black mb-6 tracking-tight">O QUE <br/><span className="text-rose-600">FAZEMOS.</span></h2>
              <p className="text-slate-500 max-w-md font-medium">Soluções completas para que você não perca tempo parado. De taxímetros a mecânica avançada.</p>
            </div>
            <a href="#contato" className="font-black text-sm uppercase tracking-widest text-rose-600 border-b-2 border-rose-600 pb-2 hover:text-rose-700 transition-colors">Ver localização completa</a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="p-10 rounded-[2.5rem] bg-slate-50 border border-transparent hover:border-rose-100 hover:bg-white transition-all shadow-sm hover:shadow-2xl hover:shadow-rose-500/5 group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-800 group-hover:bg-rose-600 group-hover:text-white transition-all mb-8 shadow-sm">
                  <s.icon size={30} />
                </div>
                <h3 className="font-display text-2xl font-black mb-4 tracking-tight">{s.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalogo" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl font-black mb-6 tracking-tight italic text-rose-600 uppercase">Catálogo de Peças</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">Reposição imediata com peças originais e certificadas para o seu taxímetro.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <h3 className="font-display font-black text-xl mb-6 text-slate-900 border-b-2 border-rose-600 pb-2 inline-block capitalize">{cat.category}</h3>
                <div className="space-y-6">
                  {cat.items.map((item, j) => (
                    <div key={j} className="group">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-slate-900 group-hover:text-rose-600 transition-colors">{item.name}</p>
                        <p className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded uppercase tracking-tighter">{item.price}</p>
                      </div>
                      <p className="text-xs text-slate-500">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-32 bg-slate-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
            <Navigation size={400} strokeWidth={0.5} />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h3 className="text-rose-600 font-black text-xs uppercase tracking-[0.4em] mb-8">Nossa História</h3>
              <h4 className="font-display text-5xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter">REFERÊNCIA EM <br/>PELOTAS DESDE <br/><span className="italic text-slate-400">O INÍCIO.</span></h4>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed font-medium">
                Fundada com a missão de oferecer precisão aos motoristas de Pelotas, a **Ramalho Taxímetros** consolidou-se como sinônimo de confiança no bairro Fragata. São mais de 20 anos dedicados à aferição rigorosa e manutenção especializada.
              </p>
              <p className="text-slate-400 text-lg mb-12 leading-relaxed font-medium">
                Nossa equipe é composta por técnicos certificados que dominam desde os sistemas mecânicos tradicionais até as mais novas tecnologias de injeção e eletrônica embarcada.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="font-display font-black text-4xl text-rose-500 mb-2 tracking-tighter">100%</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Confiança Local</p>
                </div>
                <div>
                  <p className="font-display font-black text-4xl text-rose-500 mb-2 tracking-tighter">Credenciada</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Pelas Autoridades</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                  <div className="aspect-[3/4] relative rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <Image src="https://picsum.photos/seed/work1/600/800" alt="Work" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-rose-600 p-8 rounded-3xl">
                    <Wrench size={40} className="mb-4 text-white/50" />
                    <p className="font-display font-black text-xl leading-none italic uppercase tracking-tighter text-white">Prontos para <br/>te atender.</p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
                    <p className="text-xs font-black text-rose-500 uppercase tracking-widest mb-4">Depoimento</p>
                    <p className="text-slate-300 font-medium text-sm leading-relaxed italic italic">&quot;Sempre que preciso de troca de baterias ou ajuste no taxímetro, venho no Ramalho. Serviço justo e rápido.&quot;</p>
                    <p className="mt-4 font-bold text-xs">— João P., Taxista</p>
                  </div>
                  <div className="aspect-[3/4] relative rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                    <Image src="https://picsum.photos/seed/work2/600/800" alt="Work" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contato-form" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100">
            <h2 className="font-display text-4xl font-black mb-8 text-center italic">Envie uma Mensagem</h2>
            
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mensagem Enviada!</h3>
                <p className="text-slate-500 mb-8">Agradecemos o contato. Nossa equipe responderá o mais breve possível.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="bg-rose-600 text-white px-8 py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-rose-700 transition-all"
                >
                  Enviar Nova Mensagem
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Nome Completo</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Ex: João da Silva"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium focus:outline-none focus:border-rose-300 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Seu E-mail</label>
                    <input 
                      required 
                      type="email" 
                      placeholder="seu@email.com"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium focus:outline-none focus:border-rose-300 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Telefone / WhatsApp</label>
                  <input 
                    required 
                    type="tel" 
                    placeholder="(53) 98888-8888"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium focus:outline-none focus:border-rose-300 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Como podemos ajudar?</label>
                  <textarea 
                    required 
                    rows={4}
                    placeholder="Descreva o serviço ou peça que você procura..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium focus:outline-none focus:border-rose-300 transition-colors"
                  ></textarea>
                </div>
                <button 
                  disabled={formState === 'submitting'}
                  type="submit"
                  className="w-full bg-rose-600 text-white p-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-rose-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-rose-200 disabled:opacity-50"
                >
                  {formState === 'submitting' ? 'Enviando...' : 'Enviar Solicitação'}
                  <ChevronRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="contato" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="border border-slate-100 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-2/5 p-12 md:p-20 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-5xl font-black mb-12 tracking-tighter uppercase whitespace-pre-line">ONDE <br/><span className="text-rose-600 italic">ESTAMOS.</span></h2>
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-rose-600 flex-shrink-0 shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Endereço</p>
                      <p className="font-display font-black text-xl leading-tight">Rua Dr. Frederico Bastos, 321<br/><span className="text-rose-600">PELOTAS, RS</span></p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-rose-600 flex-shrink-0 shadow-sm">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Contato</p>
                      <p className="font-display font-black text-xl leading-tight">(53) 98134-8844</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-rose-600 flex-shrink-0 shadow-sm">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Funcionamento</p>
                      <p className="font-bold text-sm text-slate-500">SEG - SEX: 08:00 às 18:00<br/>SÁBADO: 08:00 às 12:00</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-16">
                 <a 
                  href="https://wa.me/5553981348844" 
                  target="_blank"
                  className="w-full bg-slate-950 text-white p-6 rounded-2xl flex items-center justify-between font-black uppercase text-xs tracking-[0.2em] hover:bg-rose-600 transition-colors group"
                >
                  Falar no WhatsApp
                  <MessageCircle size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
            <div className="lg:w-3/5 h-[500px] lg:h-auto bg-slate-100 relative grayscale hover:grayscale-0 transition-all duration-700 group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m11!1m3!1d3391.879796014467!2d-52.368037124317!3d-31.758376474104928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-BR!2sbr!4v1714330000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-70 group-hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="bg-rose-600 p-2 rounded-xl text-white">
              <Navigation size={18} strokeWidth={3} />
            </div>
            <span className="font-display font-black text-2xl tracking-tight uppercase">Ramalho</span>
          </div>
          <div className="flex justify-center gap-10 mb-12 flex-wrap text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
            <a href="#servicos" className="hover:text-rose-600 transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-rose-600 transition-colors">Sobre Nós</a>
            <a href="#contato" className="hover:text-rose-600 transition-colors">Localização</a>
            <a href="https://wa.me/5553981348844" className="hover:text-rose-600 transition-colors">WhatsApp</a>
          </div>
          <div className="h-px w-20 bg-slate-200 mx-auto mb-10"></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-loose max-w-sm mx-auto">
            © 2024 Ramalho Taxímetros Peças e Serviços. <br/>
            Pelotas, RS — Fragata. <br/>
            <span className="text-slate-300 mt-2 block">Site criado para fins profissionais.</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
