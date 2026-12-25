"use client";
import React from "react";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
];

function Header() {
  return (
    <header className="site-header">
      <a href="/" className="brand">
        S<span>.</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <ul>
          {links.map((l) => (
            <li key={l.id}>
              <a                
                href={`#${l.id}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="header-cta" href="#contact">
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

export default Header;
