import { services } from '../config/business'
import SectionHeading from './ui/SectionHeading'
import ServiceCard from './ui/ServiceCard'

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading eyebrow={services.eyebrow} heading={services.heading} text={services.text} />
        <div className="services-grid">
          {services.items.map((service) => (
            <ServiceCard service={service} key={service.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
