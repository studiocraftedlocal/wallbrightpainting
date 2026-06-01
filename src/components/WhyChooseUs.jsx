import { whyChooseUs } from '../config/business'
import SectionHeading from './ui/SectionHeading'

function WhyChooseUs() {
  return (
    <section className="section why-section" id="why-choose-us">
      <div className="container">
        <SectionHeading eyebrow={whyChooseUs.eyebrow} heading={whyChooseUs.heading} align="center" />
        <div className="why-grid">
          {whyChooseUs.items.map((item, index) => (
            <article className="why-item" key={item.label}>
              <span className="why-item__number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
