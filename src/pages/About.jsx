
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <span className="section-label">BEHIND THE FORECAST</span>

        <h1>
          More than weather.
          <br />
          <span>A clearer perspective.</span>
        </h1>

        <p>
          WeatherNow brings real-time weather information
          into one beautiful, simple and intuitive experience.
          Wherever you go, stay one step ahead of the atmosphere.
        </p>
      </section>

      <section className="about-story">
        <div className="story-content">
          <span className="section-label">OUR PURPOSE</span>
          <h2>Weather information, <span>reimagined.</span></h2>

          <p>
            Built with modern web technologies, WeatherNow
            makes checking the weather effortless. Explore
            global cities, discover current conditions and
            access important weather metrics in seconds.
          </p>
        </div>

        <div className="story-visual">
          <span>🌍</span>
          <p>One world. Every forecast.</p>
        </div>
      </section>

      <section className="technology-section">
        <span className="section-label">UNDER THE HOOD</span>
        <h2>Built with modern technology.</h2>

        <div className="technology-grid">

          <div className="technology-card">
            <span>⚛️</span>
            <h3>React</h3>
            <p>Building interactive user interfaces.</p>
          </div>

          <div className="technology-card">
            <span>⚡</span>
            <h3>Vite</h3>
            <p>Fast development and optimized builds.</p>
          </div>

          <div className="technology-card">
            <span>🌐</span>
            <h3>Open-Meteo</h3>
            <p>Providing live weather information.</p>
          </div>

          <div className="technology-card">
            <span>🧭</span>
            <h3>React Router</h3>
            <p>Seamless navigation between pages.</p>
          </div>

          <div className="technology-card">
            <span>💾</span>
            <h3>Local Storage</h3>
            <p>Remembering your preferred temperature unit.</p>
          </div>

          <div className="technology-card">
            <span>🎨</span>
            <h3>CSS3</h3>
            <p>Responsive layouts and premium styling.</p>
          </div>

        </div>
      </section>

      <footer className="about-footer">
        <h2>Stay curious. Stay prepared.</h2>
        <p>WeatherNow — A better way to experience weather.</p>
      </footer>

    </div>
  );
}

export default About;
