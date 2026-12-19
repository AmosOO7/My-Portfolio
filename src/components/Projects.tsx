import "./Projects.css";

interface ProjectsProps {
  number: number;
  name: string;
  category: string;
  technologies: string;
  link: string;
  image?: string;
  description: string;
}

const Projects = ({
  number,
  name,
  category,
  technologies,
  link,
  image,
  description,
}: ProjectsProps) => {
  return (
    <article className="projectCard">
      <a
        className="projectImageLink"
        href={link}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${name}`}
      >
        {image ? (
          <img className="projectImage" src={image} alt={`${name} preview`} />
        ) : (
          <span className="projectPlaceholder" aria-hidden="true">
            <span className="placeholderMark">
              {name
                .split(/[\s·]+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </span>
            <span className="placeholderName">{name}</span>
          </span>
        )}
        <span className="projectArrow" aria-hidden="true">
          ↗
        </span>
      </a>
      <div className="projectBody">
        <div className="projectMeta">
          <span>{category}</span>
          <span>0{number}</span>
        </div>
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="projectTech">{technologies}</div>
        <a className="projectLink" href={link} target="_blank" rel="noreferrer">
          Explore project <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
};

export default Projects;
