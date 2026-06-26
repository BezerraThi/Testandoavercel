import './App.css'

const features = [
  {
    icon: '📄',
    title: 'Docs Fiscais',
    desc: 'Captura automática de NF-e, NFS-e e CT-e direto das Secretarias de Fazenda, 24h por dia.',
  },
  {
    icon: '⏱️',
    title: 'Controle de Pendências',
    desc: 'Dashboard com alertas de vencimentos e obrigações acessórias para todos os seus CNPJs.',
  },
  {
    icon: '📊',
    title: 'Gestão de IRPF',
    desc: 'Importação automática de informes de rendimentos e pré-preenchimento das declarações.',
  },
  {
    icon: '🚀',
    title: 'Emissão Fiscal',
    desc: 'Emita NF-e e NFS-e sem limites, com preenchimento inteligente por segmento tributário.',
  },
]

const stats = [
  { value: '+22 mil', label: 'clientes ativos' },
  { value: '+20 bi', label: 'XMLs processados' },
  { value: '+3,5 M', label: 'CNPJs monitorados' },
]

function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner wrap">
        <a href="/" className="nav__logo">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#1A56DB"/>
            <circle cx="16" cy="16" r="3" fill="#fff"/>
            <path d="M8 16C8 11.582 11.582 8 16 8s8 3.582 8 8-3.582 8-8 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          SIEG
        </a>
        <nav className="nav__links">
          <a href="#features">Soluções</a>
          <a href="#plans">Planos</a>
          <a href="#about">Empresa</a>
        </nav>
        <div className="nav__actions">
          <a href="#login" className="nav__login">Entrar</a>
          <a href="#demo" className="btn-primary">Agendar demo</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__inner">
        <span className="badge">
          <span className="badge__dot" /> Novo: Portal Nacional automatizado
        </span>
        <h1>
          Sua rotina fiscal,<br />
          <span className="accent">finalmente completa</span>
        </h1>
        <p className="hero__sub">
          Captura automática de documentos fiscais, controle de pendências em tempo real
          e relatórios inteligentes — tudo em uma plataforma.
        </p>
        <div className="hero__ctas">
          <a href="#demo" className="btn-primary hero__cta-main">
            Agendar demonstração
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>
          <a href="#features" className="btn-ghost">Ver como funciona</a>
        </div>
        <div className="hero__stats">
          {stats.map(s => (
            <div key={s.label} className="hero__stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="wrap">
        <div className="section-header">
          <span className="pill">Plataforma completa</span>
          <h2>Tudo que seu escritório precisa</h2>
          <p>Cada módulo foi construído com base nas dores reais de contadores — sem complexidade.</p>
        </div>
        <div className="features__grid">
          {features.map(f => (
            <div key={f.title} className="card">
              <div className="card__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <a href="#demo" className="card__link">
                Saiba mais →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="wrap cta-banner__inner">
        <div>
          <h2>Pronto para automatizar sua rotina fiscal?</h2>
          <p>Junte-se a mais de 22 mil escritórios e empresas que já usam a SIEG.</p>
        </div>
        <div className="cta-banner__btns">
          <a href="#demo" className="btn-white">Agendar demonstração</a>
          <a href="#contact" className="btn-ghost-white">Falar com especialista</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <span className="nav__logo footer__logo">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#1A56DB"/>
              <circle cx="16" cy="16" r="3" fill="#fff"/>
              <path d="M8 16C8 11.582 11.582 8 16 8s8 3.582 8 8-3.582 8-8 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            SIEG
          </span>
          <p>Sua rotina fiscal, finalmente completa.</p>
          <p className="footer__contact">contato@sieg.com</p>
        </div>
        <div className="footer__links">
          <div>
            <strong>Produto</strong>
            <a href="#features">Soluções</a>
            <a href="#integrations">Integrações</a>
            <a href="#plans">Planos</a>
          </div>
          <div>
            <strong>Empresa</strong>
            <a href="#about">Sobre nós</a>
            <a href="#blog">Blog</a>
            <a href="#careers">Carreiras</a>
          </div>
          <div>
            <strong>Suporte</strong>
            <a href="#help">Central de ajuda</a>
            <a href="#contact">Fale conosco</a>
            <a href="#sac">SAC</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom wrap">
        <p>© 2026 SIEG. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CtaBanner />
      </main>
      <Footer />
      <a href="https://wa.me/5511999999999" className="whatsapp-btn" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}
