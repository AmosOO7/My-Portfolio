import Projects from "../components/Projects";
import ecom from "../assets/ecom.png";
import pic from "../assets/pic.png";
import cal from "../assets/calgame.png";
import ecomm from "../assets/ecomm.png";
import cube from "../assets/cube.png";
import ifeoma from "../assets/ifeoma.png";
import EcommApp from "../assets/10.jpeg";
import github from "../assets/gitHub.jpg";

const projects = [
  {
    name: "Shifty · Employee Scheduler",
    category: "Web · Workforce scheduling",
    technologies: "Scheduling, rota management, team coordination",
    link: "https://scheduleremp.netlify.app/",
    image: "/shifty-screenshot.png",
    description:
      "A workforce scheduling app for planning employee shifts and keeping team rotas organized. Built to make schedules easier for managers to coordinate and employees to check.",
  },
  {
    name: "Clock-In",
    category: "Web · Time tracking",
    technologies: "Employee clock-in experience",
    link: "https://clock-inn.netlify.app/auth",
    image: "/clock-inn-screenshot.png",
    description:
      "An employee time-tracking experience with an authentication flow, providing a straightforward starting point for staff to access clock-in tools.",
  },
  {
    name: "Quazeez",
    category: "Web · Quiz",
    technologies: "Timed quiz experience",
    link: "https://quazeez.netlify.app/",
    image: "/quazeez-screenshot.png",
    description:
      "An assessment platform for creating quiz experiences, sharing participant links, and reviewing results from one workspace.",
  },
  {
    name: "Rosewood Legal Feedback",
    category: "Web · Client feedback",
    technologies: "WordPress, client feedback",
    link: "https://feedback-rwl.netlify.app/",
    image: "/feedback-rwl-screenshot.png",
    description:
      "A client feedback platform built for Rosewood Legal to provide a clear, dedicated way for clients to share feedback with the firm.",
  },
  {
    name: "Bitcoin Dev Kit",
    category: "Open source · Rust",
    technologies: "Rust, Bitcoin Dev Kit, Cargo",
    link: "https://github.com/bitcoindevkit/bdk_wallet",
    image: github,
    description:
      "Contributed fixes to descriptor macro panic cases and wallet-name checksum behavior, added regression coverage, worked on the bdk-cli descriptor generator, and reviewed changes across the BDK ecosystem.",
  },
  {
    name: "Mobile shopping app",
    category: "Mobile · E-commerce",
    technologies: "React Native, TypeScript, Expo, Firebase, Clerk",
    link: "https://github.com/AmosOO7/ShoppingApp",
    image: EcommApp,
    description:
      "A mobile shopping experience with authentication, Firebase-backed data, and a smooth checkout-oriented interface. Includes image handling, form management, and date formatting.",
  },
  {
    name: "Ifeoma Uchefunah",
    category: "Web · Portfolio",
    technologies: "React, TypeScript, JavaScript, CSS",
    link: "https://ifeoma-uchefunah.netlify.app/",
    image: ifeoma,
    description:
      "A personal portfolio website designed to present professional work, skills, and background in a clear, polished format.",
  },
  {
    name: "Cubes & Squares",
    category: "Web · Game",
    technologies: "React, JavaScript, HTML, CSS",
    link: "https://cubessquares.netlify.app/",
    image: cube,
    description:
      "A fast-paced arcade game where players dodge falling obstacles as the action speeds up, testing reflexes and precision.",
  },
  {
    name: "Commerca",
    category: "Web · E-commerce concept",
    technologies: "React, JavaScript, HTML, CSS",
    link: "https://commerca.netlify.app",
    image: ecom,
    description:
      "An e-commerce storefront concept focused on clean product presentation and a straightforward shopping experience.",
  },
  {
    name: "Math learning game",
    category: "Web · Education",
    technologies: "JavaScript, HTML, CSS",
    link: "https://nostalgic-gates-9b466c.netlify.app/thegame",
    image: cal,
    description:
      "An interactive game that makes practicing core maths skills more engaging through approachable, game-based activities.",
  },
  {
    name: "Device marketplace",
    category: "Web · E-commerce",
    technologies: "JavaScript, HTML, CSS",
    link: "https://nostalgic-gates-9b466c.netlify.app/saes",
    image: ecomm,
    description:
      "A product-focused storefront for mobile phones, laptops, and accessories, with an emphasis on clear product information.",
  },
  {
    name: "Image discovery",
    category: "Web · Media",
    technologies: "JavaScript, HTML, CSS",
    link: "https://nostalgic-gates-9b466c.netlify.app/lo",
    image: pic,
    description:
      "A simple image discovery and download experience designed to make browsing visual content easy and accessible.",
  },
];

const Project = () => {
  return (
    <main className="projectsPage sectionWrap">
      <header className="projectsIntro">
        <p className="sectionEyebrow">Selected work</p>
        <h1>Projects &amp; contributions.</h1>
        <p className="sectionLead">
          A mix of open-source collaboration and products built to solve
          practical problems.
        </p>
      </header>
      <div className="projectGrid">
        {projects.map((project, index) => (
          <Projects key={project.name} number={index + 1} {...project} />
        ))}
      </div>
    </main>
  );
};

export default Project;
