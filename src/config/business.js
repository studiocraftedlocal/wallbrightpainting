export const businessInfo = {
  name: 'WallBright Painting LLC',
  tagline: 'Quality Painting Services With a Personal Touch. Let your inspiration be our guide.',
  businessType: 'Interior and exterior painting for homes and businesses',
  serviceArea: 'Milford and New Haven County',
  address: '167 Cherry St. #115, Milford, CT 06460',
  phone: '+1 203-208-8213',
  phoneHref: 'tel:+12032088213',
  whatsapp: '{{WHATSAPP_NUMBER}}',
  email: '{{EMAIL_ADDRESS}}',
  mapsLink: 'https://www.google.com/maps/dir//167+Cherry+St.+#115,+Milford,+CT+06460-3466',
  hours: 'Monday-Friday: 8:00 AM-5:00 PM',
}

export const brand = {
  colors: {
    primary: '#1f5f8f',
    primaryDark: '#102f4f',
    ink: '#17202c',
    muted: '#5b6673',
    white: '#ffffff',
    background: '#fbf8f1',
    surface: '#fffefd',
    softBlue: '#f0e7d8',
    border: '#ddd4c5',
    accent: '#bd8b45',
  },
}

export const navigation = {
  links: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    { label: 'FAQ', href: '#faq' },
  ],
  cta: { label: 'Get Quote', href: '#contact' },
}

export const hero = {
  eyebrow: 'Milford & New Haven County painting services',
  heading: 'Quality painting services with a personal touch',
  text: 'Interior and exterior painting for homes and businesses in Milford and New Haven County, with clean finishes and a simple quote process. Let your inspiration be our guide.',
  primaryCta: { label: 'Get Quote', href: '#contact' },
  secondaryCta: { label: 'Call Now', href: businessInfo.phoneHref },
  trustLine: `${businessInfo.hours} | ${businessInfo.phone}`,
  image: {
    src: 'https://images.unsplash.com/photo-1693985120993-e9b203ce7631?auto=format&fit=crop&w=1600&q=80',
    alt: 'Paint roller applying fresh white paint to an interior wall',
  },
}

export const services = {
  eyebrow: 'Painting Services',
  heading: 'Careful painting work for homes and businesses',
  text: 'Choose the painting service that fits your space, from single rooms to exterior surfaces and practical wall repair.',
  items: [
    {
      title: 'Residential Painting',
      description: 'Interior and exterior painting for homes that need a clean, cared-for finish.',
      image: {
        src: 'https://images.unsplash.com/photo-1599281944885-5816f3f2054a?auto=format&fit=crop&w=800&q=80',
        alt: 'Fresh white interior wall with clean painted lines',
      },
    },
    {
      title: 'Interior Painting',
      description: 'Fresh wall and room painting with attention to neat edges and smooth surfaces.',
      image: {
        src: 'https://images.unsplash.com/photo-1693985120993-e9b203ce7631?auto=format&fit=crop&w=800&q=80',
        alt: 'Paint roller spreading white paint on an indoor wall',
      },
    },
    {
      title: 'Exterior Painting',
      description: 'Exterior painting for home and building surfaces across the local area.',
      image: {
        src: 'https://images.unsplash.com/photo-1742900280861-32bed068938b?auto=format&fit=crop&w=800&q=80',
        alt: 'Painter on a ladder applying paint to an exterior wall',
      },
    },
    {
      title: 'Commercial Painting',
      description: 'Painting services for business spaces that need a clean and professional finish.',
      image: {
        src: 'https://images.unsplash.com/photo-1675671509876-4b2288498c0d?auto=format&fit=crop&w=800&q=80',
        alt: 'Commercial painter rolling paint on a building surface',
      },
    },
    {
      title: 'Drywall Repair',
      description: 'Practical drywall repair before painting so walls are ready for a fresh coat.',
      image: {
        src: 'https://images.unsplash.com/photo-1761986757577-140af8859587?auto=format&fit=crop&w=800&q=80',
        alt: 'Worker smoothing an interior wall before painting',
      },
    },
  ],
}

export const about = {
  eyebrow: 'About WallBright',
  heading: 'Local painting service with a clean, straightforward process',
  paragraphs: [
    'WallBright Painting LLC provides residential and commercial painting for interiors, exteriors, and drywall repair.',
    'Based in Milford, the business serves customers across New Haven County with practical painting services and a personal touch.',
  ],
  image: {
    src: 'https://images.unsplash.com/photo-1652829069834-2c05031199c5?auto=format&fit=crop&w=1600&q=80',
    alt: 'Painter preparing a roller and paint tray for interior painting',
  },
}

export const whyChooseUs = {
  eyebrow: 'Why Choose Us',
  heading: 'Simple reasons to call WallBright',
  items: [
    {
      label: 'Interior and exterior work',
      text: 'Painting services for rooms, exterior surfaces, and fresh finishes.',
    },
    {
      label: 'Homes and businesses',
      text: 'Residential and commercial painting for local properties.',
    },
    {
      label: 'Milford area service',
      text: 'Serving Milford and New Haven County from a local business address.',
    },
    {
      label: 'Weekday availability',
      text: 'Open Monday through Friday from 8:00 AM to 5:00 PM.',
    },
  ],
}

export const testimonials = {
  eyebrow: 'Reviews',
  heading: 'What customers say',
  items: [],
}

export const contact = {
  eyebrow: 'Contact',
  heading: 'Request a quote or ask about your painting project',
  text: 'Call for the fastest response, get directions, or prepare your project details in the form below.',
  actions: {
    phone: { label: 'Call WallBright', value: businessInfo.phone, href: businessInfo.phoneHref },
    whatsapp: { label: 'WhatsApp', value: businessInfo.whatsapp, href: `https://wa.me/${businessInfo.whatsapp}` },
    email: { label: 'Email', value: businessInfo.email, href: `mailto:${businessInfo.email}` },
    directions: { label: 'Get Directions', value: businessInfo.address, href: businessInfo.mapsLink, external: true },
  },
  details: [
    { label: 'Address', value: businessInfo.address },
    { label: 'Hours', value: businessInfo.hours },
    { label: 'Service Area', value: businessInfo.serviceArea },
  ],
  form: {
    fields: [
      { id: 'name', label: 'Name', placeholder: 'Your name', type: 'text', autocomplete: 'name', required: true },
      { id: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email', autocomplete: 'email', required: true },
      { id: 'phone', label: 'Phone', placeholder: '+1 203 000 0000', type: 'tel', autocomplete: 'tel', required: false },
      { id: 'address', label: 'Address', placeholder: 'Project location', type: 'text', autocomplete: 'street-address', required: false },
      { id: 'message', label: 'Message', placeholder: 'Tell us about the rooms, surfaces, or repair work you have in mind.', type: 'textarea', required: true },
    ],
    submitLabel: 'Prepare Quote Details',
    confirmation: 'Thanks - your details are ready. For the fastest response, please call or use one of the contact options above.',
  },
}

export const faq = {
  eyebrow: 'FAQ',
  heading: 'Common questions',
  items: [
    {
      question: 'What painting services do you offer?',
      answer: 'WallBright Painting LLC offers residential painting, interior painting, exterior painting, commercial painting, and drywall repair.',
    },
    {
      question: 'Do you handle both homes and businesses?',
      answer: 'Yes. WallBright Painting LLC provides painting services for homes and businesses.',
    },
    {
      question: 'What areas do you serve?',
      answer: 'The service area includes Milford and New Haven County, Connecticut.',
    },
    {
      question: 'How can I request a quote?',
      answer: 'Use the contact form, call the phone number, or use the directions link to connect with WallBright Painting LLC.',
    },
  ],
}

export const footer = {
  navigationLabel: 'Footer navigation',
  copyrightText: 'All rights reserved.',
}

export const isRenderable = (value) => {
  if (value === null || value === undefined) return false
  if (Array.isArray(value)) return value.some(isRenderable)
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed.length > 0 && !/\{\{.*\}\}/.test(trimmed)
  }
  return true
}
