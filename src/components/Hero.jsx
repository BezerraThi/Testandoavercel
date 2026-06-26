import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__mesh" aria-hidden="true">
        <div className="hero__mesh-circle hero__mesh-circle--1" />
        <div className="hero__mesh-circle hero__mesh-circle--2" />
        <div className="hero__mesh-circle hero__mesh-circle--3" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            Novo: Portal Nacional automatizado
          </span>

          <h1 className="hero__headline">
            Sua rotina fiscal,<br />
            <span className="hero__headline-accent">finalmente completa</span>
          </h1>

          <p className="hero__sub">
            Captura automática de documentos fiscais, controle de pendências em tempo
            real e relatórios inteligentes — tudo em uma única plataforma integrada.
          </p>

          <div className="hero__checks">
            <span>✓ Captura automática de XMLs</span>
            <span>✓ Integração com +28 ERPs</span>
            <span>✓ Sem limite de CNPJs</span>
          </div>

          <div className="hero__ctas">
            <a href="#demo" className="btn-primary hero__btn-main">
              Agendar minha demonstração
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </a>
            <div className="hero__secondary-ctas">
              <a href="#accountants" className="hero__secondary-link">Sou Contador →</a>
              <a href="#companies" className="hero__secondary-link">Sou Empresa →</a>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__dashboard">
            <div className="hero__dashboard-bar">
              <div className="hero__dashboard-dots">
                <span /><span /><span />
              </div>
              <span className="hero__dashboard-title">Painel Fiscal — SIEG</span>
            </div>
            <div className="hero__dashboard-body">
              <div className="hero__metric">
                <span className="hero__metric-label">XMLs capturados hoje</span>
                <span className="hero__metric-value">48.392</span>
                <span className="hero__metric-badge hero__metric-badge--green">↑ 12% vs ontem</span>
              </div>
              <div className="hero__metric">
                <span className="hero__metric-label">Pendências em aberto</span>
                <span className="hero__metric-value">3</span>
                <span className="hero__metric-badge hero__metric-badge--orange">Requer atenção</span>
              </div>
              <div className="hero__chart-placeholder">
                <div className="hero__chart-bar" style={{height:'60%'}} />
                <div className="hero__chart-bar" style={{height:'80%'}} />
                <div className="hero__chart-bar" style={{height:'45%'}} />
                <div className="hero__chart-bar hero__chart-bar--active" style={{height:'95%'}} />
                <div className="hero__chart-bar" style={{height:'70%'}} />
                <div className="hero__chart-bar" style={{height:'55%'}} />
                <div className="hero__chart-bar" style={{height:'88%'}} />
              </div>
              <div className="hero__status-list">
                <div className="hero__status-item hero__status-item--ok">
                  <span className="hero__status-dot" />
                  NF-e sincronizadas
                </div>
                <div className="hero__status-item hero__status-item--ok">
                  <span className="hero__status-dot" />
                  SPED enviado
                </div>
                <div className="hero__status-item hero__status-item--warn">
                  <span className="hero__status-dot" />
                  IRPF — prazo em 2 dias
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__stats">
        <div className="container hero__stats-inner">
          <div className="hero__stat">
            <strong>+22 mil</strong>
            <span>clientes ativos</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>+20 bilhões</strong>
            <span>XMLs processados</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>+3,5 milhões</strong>
            <span>CNPJs monitorados</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>99,9%</strong>
            <span>de uptime garantido</span>
          </div>
        </div>
      </div>
    </section>
  )
}
