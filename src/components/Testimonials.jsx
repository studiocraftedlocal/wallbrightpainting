import { testimonials } from '../config/business'
import SectionHeading from './ui/SectionHeading'

function Testimonials() {
  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <SectionHeading eyebrow={testimonials.eyebrow} heading={testimonials.heading} align="center" />
        <div className="testimonials-grid">
          {testimonials.items.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.quote}>
              <p>{testimonial.quote}</p>
              <span>{testimonial.name}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
