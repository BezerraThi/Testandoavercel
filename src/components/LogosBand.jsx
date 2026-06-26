import './LogosBand.css'

const logos = [
  'Torra', 'Unimed', 'Makita', 'Kia', 'RedeTV', 'São Lucas',
  'Ambev', 'Bradesco', 'Natura', 'Embrapa'
]

export default function LogosBand() {
  return (
    <section className="logos-band">
      <div className="container">
        <p className="logos-band__label">Empresas que confiam na SIEG</p>
        <div className="logos-band__track-wrap">
          <div className="logos-band__track">
            {[...logos, ...logos].map((name, i) => (
              <div key={i} className="logos-band__logo">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
