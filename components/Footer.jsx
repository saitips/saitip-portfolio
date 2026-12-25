import React from 'react'

const Footer = () => {
const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer section-wrap">
      <p className="brand">S<span>.</span></p>
      <p>Designed & developed with care.</p>
      <p>&copy; {currentYear} Saitip</p>
    </footer>
  )
}

export default Footer