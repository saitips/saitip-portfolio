import React from "react";

const About = () => {
  return (
    <section id="about" className="section-wrap">
      <div className="section-kicker">
        <span>01</span> / A LITTLE INTRO
      </div>
      <div className="intro-content">
        <h2>
          Turning ideas into
          <br />
          <em>reliable websites.</em>
        </h2>
      <div className="intro-text">
      <p>
        I enjoy building websites that balance usability, performance, and
        maintainability. My experience covers WordPress development, custom
        theme and function work, front-end implementation, and technical SEO.
      </p>
      <p>
        I value practical solutions, thoughtful details, and code that is easy
        for a team to understand and maintain.
      </p>
      <p><a className="text-link" href="#contact">More about working together <span aria-hidden="true">↗</span></a></p>
      </div>
      </div>
    </section>
  );
};

export default About;
