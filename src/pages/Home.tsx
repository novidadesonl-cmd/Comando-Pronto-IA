import { Link } from 'react-router-dom';

const categories = [
  { icon: '📝', label: 'Conteúdo', desc: 'Reels, carrosséis, legendas' },
  { icon: '💬', label: 'WhatsApp', desc: 'Atendimento e fechamento' },
  { icon: '📢', label: 'Venda', desc: 'Ofertas, objeções, CTAs' },
  { icon: '📅', label: 'Calendário', desc: '7 e 30 dias de conteúdo' },
  { icon: '🎯', label: 'Anúncios', desc: 'Criativos e copies' },
  { icon: '✨', label: 'Humanização', desc: 'Remova cara de robô' },
];

const benefits = [
  { icon: '⚡', title: 'Resultado imediato', desc: 'Copie o comando, cole na IA e receba um texto profissional em segundos.' },
  { icon: '🎯', title: 'Contexto completo', desc: 'Nicho, público, dor, desejo e tom de voz — tudo estruturado no prompt.' },
  { icon: '🔄', title: 'Ajuste e refine', desc: 'Peça variações, encurte, humanize. O sistema guia cada iteração.' },
  { icon: '📊', title: 'Mais de 15 categorias', desc: 'Conteúdo, venda, WhatsApp, anúncios, humanização e muito mais.' },
];

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl glass glow-sm p-10 md:p-14">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-blue-400">
              Prompts guiados para vender melhor
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Os prompts certos geram resultados extraordinários.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
              Encontre, personalize e aplique comandos prontos para criar conteúdos que vendem e conectam.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/gerador" className="btn-gradient rounded-full px-7 py-3 shadow-lg shadow-blue-900/40">
                Começar agora
              </Link>
              <Link to="/biblioteca" className="rounded-full border border-white/10 bg-white/5 px-7 py-3 font-bold text-slate-200 hover:bg-white/10 transition-colors">
                Ver biblioteca
              </Link>
            </div>
          </div>

          {/* Prompt comparison */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
              <p className="text-xs font-black uppercase tracking-widest text-red-400">Prompt fraco</p>
              <p className="mt-2 text-red-200/80">"Faça um post sobre meu produto."</p>
            </div>
            <div className="flex items-center justify-center text-slate-500 text-sm font-bold">↓ Com o Comando Pronto IA ↓</div>
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-400">Prompt profissional</p>
              <p className="mt-2 leading-7 text-emerald-200/90">
                Crie um post para [público], que sofre com [dor], deseja [resultado], usando tom [tom], com gancho forte, exemplo real e CTA para [ação].
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-center text-2xl font-black tracking-tight text-white">Categorias populares</h2>
        <p className="mt-2 text-center text-slate-400">Escolha o tipo de conteúdo que você quer criar hoje</p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat.label} to="/gerador" className="glass glass-hover rounded-2xl p-5 text-center">
              <span className="text-3xl">{cat.icon}</span>
              <p className="mt-2 font-bold text-white">{cat.label}</p>
              <p className="mt-1 text-sm text-slate-400">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="text-center text-2xl font-black tracking-tight text-white">Como funciona</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { n: '01', title: 'Escolha o comando', desc: 'Selecione o tipo: post, roteiro, anúncio, WhatsApp ou calendário.' },
            { n: '02', title: 'Preencha os campos', desc: 'Nicho, público, dor, desejo, tom de voz e objetivo em segundos.' },
            { n: '03', title: 'Copie e aplique', desc: 'Cole na IA de sua preferência e receba um resultado profissional.' },
          ].map((step) => (
            <div key={step.n} className="glass rounded-2xl p-6">
              <span className="text-4xl font-black text-blue-500/40">{step.n}</span>
              <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 leading-7 text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section>
        <h2 className="text-center text-2xl font-black tracking-tight text-white">Por que usar comandos prontos?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {benefits.map((b) => (
            <div key={b.title} className="glass rounded-2xl p-6 flex gap-4">
              <span className="text-2xl shrink-0">{b.icon}</span>
              <div>
                <h3 className="font-bold text-white">{b.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
