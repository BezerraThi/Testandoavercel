import './Features.css'

const features = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2L2 7l12 5 12-5-12-5zM2 17l12 5 12-5M2 12l12 5 12-5"/>
      </svg>
    ),
    tag: 'Docs Fiscais',
    title: 'Captura automática de todos os seus documentos',
    desc: 'Coleta NF-e, NFS-e, CT-e, MDF-e e XML diretamente das Secretarias de Fazenda, sem intervenção manual.',
    checks: ['Monitoramento 24/7', 'Download automático', 'Validação de XML', 'Armazenamento em nuvem'],
    color: 'blue',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="14" r="11"/><path d="M14 8v6l4 2"/>
      </svg>
    ),
    tag: 'Controle de Pendências',
    title: 'Nunca perca um prazo fiscal de novo',
    desc: 'Dashboard unificado com alertas inteligentes para obrigações acessórias, vencimentos e inconsistências detectadas.',
    checks: ['Alertas por e-mail e WhatsApp', 'Painel de pendências por CNPJ', 'Priorização automática', 'Histórico de compliance'],
    color: 'green',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="22" height="22" rx="3"/><path d="M9 14l3 3 7-7"/>
      </svg>
    ),
    tag: 'Gestão de IRPF',
    title: 'Prepare declarações com dados já organizados',
    desc: 'Importação automática de informes de rendimentos, gastos médicos e bens patrimoniais de todos os seus clientes.',
    checks: ['Importação de múltiplos clientes', 'Pré-preenchimento de dados', 'Relatório de inconsistências', 'Integração com PGDIRPF'],
    color: 'purple',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    tag: 'Emissão Fiscal',
    title: 'Emita notas fiscais sem limites de quantidade',
    desc: 'NF-e, NFS-e e CT-e com preenchimento inteligente baseado no histórico e regras tributárias por segmento.',
    checks: ['Sem limite de emissões', 'Regras tributárias automáticas', 'Envio por e-mail integrado', 'Cancelamento com 1 clique'],
    color: 'orange',
  },
]

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="features__header">
          <span className="section-label">Plataforma completa</span>
          <h2 className="features__title">
            Tudo que o seu escritório precisa,<br />em um só lugar
          </h2>
          <p className="features__sub">
            Cada módulo foi construído com base nas dores reais de contadores e
            equipes fiscais — sem complexidade desnecessária.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f) => (
            <article key={f.tag} className={`feature-card feature-card--${f.color}`}>
              <div className="feature-card__icon">{f.icon}</div>
              <span className="feature-card__tag">{f.tag}</span>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
              <ul className="feature-card__checks">
                {f.checks.map(c => (
                  <li key={c}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8l4 4 6-6"/>
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
              <a href="#demo" className="feature-card__link">
                Saiba mais
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3"/>
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
