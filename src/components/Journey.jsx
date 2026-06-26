import './Journey.css'

const steps = [
  {
    time: '24 horas',
    title: 'Operação rodando',
    desc: 'Sua conta é configurada, os CNPJs são cadastrados e a captura de documentos começa imediatamente.',
    icon: '⚡',
  },
  {
    time: '15 dias',
    title: 'Automação completa',
    desc: 'Toda a rotina de captura está automatizada. Seu time para de baixar XMLs manualmente.',
    icon: '🔄',
  },
  {
    time: '20 dias',
    title: 'Controle de compliance',
    desc: 'Pendências mapeadas, alertas configurados e obrigações acessórias todas monitoradas.',
    icon: '✅',
  },
  {
    time: '30 dias',
    title: 'Visibilidade estratégica',
    desc: 'Relatórios gerenciais prontos, gestores com acesso ao painel e escritório 100% digital.',
    icon: '📊',
  },
]

export default function Journey() {
  return (
    <section className="journey">
      <div className="container">
        <div className="journey__header">
          <span className="section-label">Implementação rápida</span>
          <h2 className="journey__title">
            De zero ao controle fiscal total<br />em 30 dias
          </h2>
          <p className="journey__sub">
            Nosso time de onboarding acompanha cada etapa para garantir que
            seu escritório extraia o máximo valor desde o primeiro dia.
          </p>
        </div>

        <div className="journey__timeline">
          {steps.map((step, i) => (
            <div key={i} className="journey__step">
              <div className="journey__step-left">
                <div className="journey__step-icon">{step.icon}</div>
                {i < steps.length - 1 && <div className="journey__step-line" />}
              </div>
              <div className="journey__step-content">
                <span className="journey__step-time">{step.time}</span>
                <h3 className="journey__step-title">{step.title}</h3>
                <p className="journey__step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="journey__cta">
          <a href="#demo" className="btn-primary">
            Começar agora — é gratuito por 30 dias
          </a>
        </div>
      </div>
    </section>
  )
}
