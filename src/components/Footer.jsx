import { businessInfo, footer, navigation, isRenderable } from '../config/business'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div>
          <a className="footer-brand" href="#top">
            {businessInfo.name}
          </a>
          <p>{businessInfo.address}</p>
          <p>{businessInfo.hours}</p>
        </div>
        <nav aria-label={footer.navigationLabel}>
          {navigation.links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={businessInfo.phoneHref}>{businessInfo.phone}</a>
          {isRenderable(businessInfo.email) && <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a>}
          <p>
            {new Date().getFullYear()} {footer.copyrightText}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
