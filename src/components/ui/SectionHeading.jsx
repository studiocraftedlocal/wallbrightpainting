function SectionHeading({ eyebrow, heading, text, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && <h2>{heading}</h2>}
      {text && <p>{text}</p>}
    </div>
  )
}

export default SectionHeading
