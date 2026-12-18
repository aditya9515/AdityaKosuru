export function Hero() {
  return (
    <section id="top" className="intro-grid site-container">
      <div>
        <p>Aditya Kosuru · Tatanagar, India</p>
        <h1>Backend engineering<br />&amp; developer tools</h1>
        <p className="intro-statement">I build payment services in Go and desktop tools for developers. I’m available for internships in Bengaluru, Hyderabad and remotely in India.</p>
        <nav className="intro-actions" aria-label="Portfolio highlights">
          <a href="/riskflow">Explore RiskFlow ↗</a>
          <a href="/Aditya_Kosuru.pdf">View résumé ↗</a>
        </nav>
      </div>
      <img className="intro-photo" data-portrait src="/images/portrait.png" alt="Aditya Kosuru" />
    </section>
  );
}
