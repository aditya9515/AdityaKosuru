export function About() {
  return (
    <section id="about" className="section about site-container">
      <div className="section-index">
        <span>(01)</span>
      </div>
      <h2 className="section-heading scramble" data-scramble="ABOUT">
        ABOUT
      </h2>
      <div className="about-copy">
        <p className="reveal-copy" data-lines>
          I work on backend services and developer tools, from payment retries and database queries to Windows process handling.
        </p>
        <p className="reveal-copy about-copy-secondary" data-lines>
          I’m a Data Science undergraduate at Manipal Academy of Higher
          Education, graduating in 2027. My work spans React, Next.js,
          FastAPI, Firebase, Spark, Hadoop, NLP, and applied LLM systems.
        </p>
      </div>
      <div className="profile-facts" aria-label="Profile highlights">
        <div>
          <span>Education</span>
          <strong>B.Tech · Data Science</strong>
        </div>
        <div>
          <span>Graduation</span>
          <strong>July 2027</strong>
        </div>
        <div>
          <span>Focus</span>
          <strong>Backend · Developer tools</strong>
        </div>
      </div>
    </section>
  );
}
