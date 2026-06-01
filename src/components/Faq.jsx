import { faq } from '../config/business'
import SectionHeading from './ui/SectionHeading'

function Faq() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <SectionHeading eyebrow={faq.eyebrow} heading={faq.heading} />
        <div className="faq-list">
          {faq.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
