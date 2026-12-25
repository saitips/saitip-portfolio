import React from 'react'
import Link from 'next/link'

const Contact = () => {
  return (
    <section id="contact" className="contact-section section-wrap">
      <div className="section-kicker"><span>05</span> / CONTACT</div>
      <p className="contact-overline">HAVE A PROJECT OR AN OPPORTUNITY?</p>
      <h2>Let&apos;s make<br /><em>something meaningful.</em></h2>
      <p><Link className="contact-email" href="mailto:saitip.s.work@gmail.com">saitip.s.work@gmail.com </Link></p>
      <ul className="social-links">
        <li><a href="https://www.linkedin.com/in/saitip-s-work/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="https://github.com/saitip-s-work" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="#top" target="_blank" rel="noopener noreferrer">back to top <span aria-hidden="true">↗</span></a></li>
      </ul>
    </section>
  )
}

export default Contact