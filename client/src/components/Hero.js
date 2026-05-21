function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Adarsh</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p>
          I build responsive and modern web applications using
          React, Node.js, MongoDB and JavaScript.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;