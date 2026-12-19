import "./Skill.css";

const skillGroups = [
  {
    title: "Support & infrastructure",
    skills: [
      "Tier 1 & 2 support",
      "Microsoft 365",
      "Incident management",
      "Networking",
      "VPN & firewalls",
      "Virtual machines",
      "System administration",
      "Cybersecurity",
      "Backup & recovery",
      "Quality assurance",
    ],
  },
  {
    title: "Development & tools",
    skills: [
      "Rust",
      "JavaScript",
      "Java",
      "PHP",
      "React",
      "React Native",
      "Firebase",
      "WordPress",
      "HTML & CSS",
      "Git & GitHub",
    ],
  },
];

const Skill = () => {
  return (
    <section className="skillsSection sectionWrap" id="skills">
      <div className="sectionHeading">
        <p className="sectionEyebrow">My toolkit</p>
        <h2>Skills built through real work.</h2>
        <p className="sectionLead">
          Practical experience across support operations, infrastructure, and
          software delivery.
        </p>
      </div>
      <div className="skillGroups">
        {skillGroups.map((group) => (
          <div className="skillGroup" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skillList">
              {group.skills.map((skill) => (
                <span className="skillPill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="impactStrip">
        <div>
          <strong>25%</strong>
          <span>higher first-contact resolution</span>
        </div>
        <div>
          <strong>40%</strong>
          <span>fewer unnecessary escalations</span>
        </div>
        <div>
          <strong>15+</strong>
          <span>support cases quality-reviewed daily</span>
        </div>
      </div>
    </section>
  );
};

export default Skill;
