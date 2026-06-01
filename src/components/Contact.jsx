import { useState } from 'react'
import { contact, isRenderable } from '../config/business'
import Button from './ui/Button'
import SectionHeading from './ui/SectionHeading'

function Contact() {
  const [hasPreparedDetails, setHasPreparedDetails] = useState(false)
  const actionItems = Object.values(contact.actions).filter((item) => isRenderable(item.value) && isRenderable(item.href))

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasPreparedDetails(true)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <SectionHeading eyebrow={contact.eyebrow} heading={contact.heading} text={contact.text} />

          <div className="contact-actions">
            {actionItems.map((action) => (
              <Button
                href={action.href}
                variant={action.label === contact.actions.directions.label ? 'secondary' : 'primary'}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noopener noreferrer' : undefined}
                key={action.label}
              >
                {action.label}
              </Button>
            ))}
          </div>

          <dl className="contact-details">
            {contact.details.filter((detail) => isRenderable(detail.value)).map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {contact.form.fields.map((field) => (
            <label className="form-field" htmlFor={field.id} key={field.id}>
              <span>{field.label}</span>
              {field.type === 'textarea' ? (
                <textarea id={field.id} name={field.id} placeholder={field.placeholder} rows="6" required={field.required} />
              ) : (
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  autoComplete={field.autocomplete}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              )}
            </label>
          ))}
          <button className="button button--primary" type="submit">
            {contact.form.submitLabel}
          </button>
          {hasPreparedDetails && <p className="form-confirmation">{contact.form.confirmation}</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact
