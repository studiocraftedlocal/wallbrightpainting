import { about } from '../config/business'
import SectionHeading from './ui/SectionHeading'

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-layout">
        <div className="about-image">
          <img src={about.image.src} alt={about.image.alt} loading="lazy" />
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
