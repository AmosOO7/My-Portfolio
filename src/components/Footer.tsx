import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footerContainer">
      <div className="footerInner">
        <div className="footerTop">
          <div>
            <p className="sectionEyebrow">Have a challenge in mind?</p>
            <h2>Let&apos;s make something work better.</h2>
          </div>
          <a
            className="footerEmail"
            href="mailto:ayokunleakinsiku00@gmail.com"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footerBottom">
          <span>© {new Date().getFullYear()} Ayokunle Akinsiku</span>
          <span>Lagos, Nigeria · Open to remote</span>
          <div className="footerSocials">
            <a
              href="https://github.com/AmosOO7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/akinsiku-ayokunle-a03021177/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
