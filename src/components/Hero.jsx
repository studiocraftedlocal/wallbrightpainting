import { businessInfo, hero } from '../config/business'
import Button from './ui/Button'

function Hero() {
  return (
    <section className="hero-section" id="top">
      <img className="hero-section__image" src={hero.image.src} alt={hero.image.alt} />
      <div className="hero-section__overlay" />
      <div className="container hero-section__content">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.heading}</h1>
        <p className="hero-section__text">{hero.text}</p>
        <div className="hero-section__actions">
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
        <p className="hero-section__trust">{hero.trustLine}</p>
        <span className="hero-section__area">{businessInfo.serviceArea}</span>
      </div>
    </section>
  )
}

export default Hero
