import "./Header.css";

const Header = () => {
  return (
    <header className="hero" id="home">
      <div className="heroInner">
        <div className="heroCopy">
          <p className="heroEyebrow">
            <span className="availabilityDot" />
            Lagos, Nigeria · Open to remote opportunities
          </p>
          <h1>
            Ayokunle
            <br />
            <span>Akinsiku.</span>
          </h1>
          <p className="heroRole">
            Technical Support <span>×</span> Software Engineering
          </p>
          <p className="heroIntro">
            I solve complex technical problems, build useful products, and help
            teams deliver better experiences. From Microsoft 365 support to
            open-source Rust contributions, I bring ownership to every layer.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="/Ayokunle_Akinsiku_CV.pdf" download>
              Download my CV <span aria-hidden="true">↓</span>
            </a>
            <a className="textButton" href="mailto:ayokunleakinsiku00@gmail.com">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="heroSocials" aria-label="Social profiles">
            <a
              href="https://github.com/AmosOO7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/akinsiku-ayokunle-a03021177/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="heroAside" aria-label="Career highlights">
          <div className="heroOrb" aria-hidden="true">
            <span>AA</span>
          </div>
          <div className="heroStat">
            <strong>25%</strong>
            <span>improvement in first-contact resolution</span>
          </div>
          <div className="heroStat">
            <strong>BDK</strong>
            <span>open-source contributor · Rust</span>
          </div>
        </div>
      </div>
      <a className="scrollCue" href="#services">
        <span aria-hidden="true">↓</span> Scroll to explore
      </a>
    </header>
  );
};

export default Header;
