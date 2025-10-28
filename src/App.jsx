
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from 'react-icons/fa';
import logo from './assets/logo-ecliptix.png';

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date('2025-11-25T23:59:00');
    const tick = () => {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days:0,hours:0,minutes:0,seconds:0 });
        return;
      }
      const days = Math.floor(diff / (1000*60*60*24));
      const hours = Math.floor((diff / (1000*60*60)) % 24);
      const minutes = Math.floor((diff / (1000*60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <img src={logo} alt="Ecliptix" className="logo" />
          <h1 className="brand-title">Ecliptix</h1>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <motion.h2 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }} className="hero-title">
            Donnez vie à votre startup <span className="accent">IA</span> avec <span className="accent">Ecliptix</span>
          </motion.h2>
          <p className="hero-sub">3 sites web + 2 MVP offerts aux porteurs de projets à fort impact !</p>
          <a className="cta" href="https://docs.google.com/forms/d/e/1FAIpQLSf3w7hWSH6JFAt5uytN7sOk9lTeKQv6RilegCL87b4O4uIf2Q/viewform?usp=header" target="_blank" rel="noreferrer">Soumettre mon projet</a>
          <div className="timer">
            Clôture des candidatures dans : <span className="timer-value">{timeLeft.days}j {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s</span>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="orb"></div>
            <div className="smile"></div>
          </div>
        </section>

        <section className="about">
          <h3>À propos d’Ecliptix</h3>
          <p>Créée en 2023, Ecliptix est un startup studio sénégalais spécialisé dans l’accompagnement de startups tech et innovantes. Nous combinons incubation, développement et formation pour propulser les projets à fort impact.</p>

          <div className="cards">
            <div className="card">
              <h4>Mission</h4>
              <p>Accompagner, créer et former les talents et solutions tech à fort impact.</p>
            </div>
            <div className="card">
              <h4>Vision</h4>
              <p>Bâtir un écosystème d'innovation durable porté par des talents africains.</p>
            </div>
          </div>
        </section>

        <section className="services">
          <h3>Nos Services</h3>
          <div className="services-grid">
            <div className="service">Développement MVP</div>
            <div className="service">Solutions IA & Data</div>
            <div className="service">UI/UX & Product Design</div>
            <div className="service">Conseil digital</div>
            <div className="service">Formations tech</div>
            <div className="service">Accompagnement startups</div>
          </div>
        </section>

        <section className="criteria">
          <h3>Critères de sélection</h3>
          <ol>
            <li><strong>Pertinence :</strong> L'IA doit être centrale et répondre à un besoin réel.</li>
            <li><strong>Clarté :</strong> Proposition de valeur et compréhension du marché.</li>
            <li><strong>Maturité :</strong> Motivation, disponibilité et compétences.</li>
            <li><strong>Innovation :</strong> Approche ou technologie différenciante.</li>
            <li><strong>Impact :</strong> Contribution sociale, économique ou environnementale.</li>
            <li><strong>Faisabilité :</strong> Réalisable techniquement et économiquement.</li>
            <li><strong>Alignement :</strong> Valeurs partagées avec Ecliptix.</li>
          </ol>
        </section>

        <section className="form-section">
          <h3>Prêt à lancer votre projet ?</h3>
          <p>Postulez via le lien ci-dessous avant le 25 novembre à 23h59.</p>
          <a className="cta" href="https://docs.google.com/forms/d/e/1FAIpQLSf3w7hWSH6JFAt5uytN7sOk9lTeKQv6RilegCL87b4O4uIf2Q/viewform?usp=header" target="_blank" rel="noreferrer">Remplir le formulaire</a>
        </section>
      </main>

      <footer className="footer">
        <div className="socials">
          <a href="#"><FaFacebookF /></a>
          <a href="https://www.linkedin.com/company/ecliptix-group/"><FaLinkedinIn /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTwitter /></a>
        </div>
        <div className="contact">📧 contact.ecliptixsas@gmail.com | 📞 +221 78 436 35 37 | Saint-Louis, Sénégal</div>
        <div className="legal"><a href="#">Mentions légales</a> | <a href="#">Politique de confidentialité</a></div>
      </footer>
    </div>
  );
}
