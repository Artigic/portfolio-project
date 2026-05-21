function Projects() {
  const projectData = [
    {
      title: "Expense Tracker",
      description:
        "A full stack expense tracker application with authentication and dashboard.",
      tech: "React, Node.js, MongoDB",
    },

    {
      title: "Portfolio Website",
      description:
        "Responsive personal portfolio website with modern UI design.",
      tech: "React, CSS",
    },

    {
      title: "Weather App",
      description:
        "Weather forecast application using external weather API.",
      tech: "JavaScript, API",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;