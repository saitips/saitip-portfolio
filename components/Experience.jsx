import React from "react";
const jobs = [
  {
    id: "01",
    company: "Niche Keyword Co., Ltd.",
    position: "WEB DEVELOPER",
    period: "Apr 2018 – present",
    description: [
      "Build and maintain WordPress websites with custom themes, custom functions, and plugin customization to meet client and business requirements.",
      "Implement Technical SEO improvements (metadata, sitemaps, site structure, indexing fixes) and optimize site speed and Core Web Vitals.",
      "Configure GA4 event tracking and Google Tag Manager to give marketing teams accurate conversion and behavior data.",
      "Manage domains, DNS, hosting, SSL, and Cloudflare; handle site migrations and resolve production issues.",
      "Collaborate with project managers and marketing teams to plan, deliver, and maintain website updates.",
    ],
  },
  {
    id: "02",
    company: "Jib Jib Studio Co., Ltd.",
    position: "WEB DEVELOPER",
    period: "Nov 2013 – Mar 2018",
    description: [
      "Developed and maintained websites.",
      "Worked on front-end implementation and website functionality.",
    ],
  },
  {
    id: "03",
    company: "Ratchathani University",
    position: "WEBMASTER",
    period: "Jul 2012 – Oct 2013",
    description: [
      "Managed and maintained university website (Joomla) content and functionality.",
    ],
  },
  {
    id: "04",
    company: "HHK Intertrade Co., Ltd.",
    position: "WEBMASTER",
    period: "Nov 2011 – Jun 2012",
    description: [
      "Maintained the company website and supported day-to-day updates.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-experience">
      <div className="section-wrap experience-layout">
        <div>
          <div className="section-kicker"><span>04</span> / EXPERIENCE</div>
          <h2>
            Experience built
            <br />
            through <em>doing.</em>
          </h2>
        </div>
        <div className="experience-copy">
          <p className="experience-years">
            10<span>+</span>
          </p>
          <h3>Years in web development</h3>
          <p>
            Hands-on experience developing and maintaining websites, with a
            focus on WordPress, custom functionality, front-end implementation,
            and website optimization.
          </p>
          <div className="experience-note">
            {jobs.map((job) => (
              <div key={job.id}>
                <h4>{job.position}</h4>
                <p>
                  {job.company} | {job.period}
                </p>
                <ul>
                  {job.description.map((desc, index) => (
                    <li key={index}>{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
