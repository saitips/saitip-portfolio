import React from "react";
import CodeWindow from "./CodeWindow";

const Hero = () => {
  return (
    <section id="home" className="hero section-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</p>
        <h1>Building thoughtful <em>digital experiences</em>.</h1>
        <p className="hero-description">
          Hi, I'm Saitip - a Web Developer with 10+ years of experience,
          specializing in WordPress development, front-end implementation, and
          technical SEO.
        </p>
        <p className="hero-actions">
          <a className="button button-dark" href="https://drive.google.com/file/d/1HCCe2nRg5bhpx1GmxRy6AkAOj3oBc4S8/view?usp=sharing">
            Download CV
          </a>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
      <div className="hero__visual">
        <CodeWindow />
      </div>
    </section>
  );
};

export default Hero;
