import "./Services.css";

const services = [
  {
    number: "01",
    title: "Technical support & IT operations",
    description:
      "I support people and infrastructure with clear communication and steady case ownership, from first report through resolution.",
    capabilities: [
      "Microsoft 365 & remote support",
      "Network, VPN & firewall troubleshooting",
      "Virtual machines & endpoint setup",
      "Incident quality, escalation & mentoring",
    ],
  },
  {
    number: "02",
    title: "Software & open source",
    description:
      "I turn practical needs into dependable web and mobile applications, and contribute fixes and reviews to open-source software.",
    capabilities: [
      "React, React Native & JavaScript",
      "Rust contributions to Bitcoin Dev Kit",
      "Firebase & WordPress solutions",
      "Testing, documentation & collaboration",
    ],
  },
];

const Services = () => {
  return (
    <section className="servicesSection sectionWrap" id="services">
      <div className="sectionHeading">
        <p className="sectionEyebrow">What I do</p>
        <h2>Support that solves. Software that serves.</h2>
        <p className="sectionLead">
          A hands-on blend of customer support, infrastructure, and product
          development.
        </p>
      </div>
      <div className="serviceGrid">
        {services.map((service) => (
          <article className="serviceCard" key={service.number}>
            <span className="serviceNumber">{service.number}</span>
            <h3>{service.title}</h3>
            <p className="serviceDescription">{service.description}</p>
            <ul>
              {service.capabilities.map((capability) => (
                <li key={capability}>
                  <span aria-hidden="true">↗</span>
                  {capability}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
