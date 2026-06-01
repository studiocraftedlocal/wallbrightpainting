function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-card__image">
        <img src={service.image.src} alt={service.image.alt} loading="lazy" />
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </article>
  )
}

export default ServiceCard
