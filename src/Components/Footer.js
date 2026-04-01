import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <section className="contact-info">
                    <h2>John Doe</h2>
                    <ul>
                        <li>40 rue Laure Dielbold</li>
                        <li>Paris, France</li>
                        <li>+33 1 23 45 67 89</li>
                        <li>john.doe@example.com</li>
                    </ul>
                </section>
                <section className="useful-links">
                    <h2>Liens utiles</h2>
                    <ul>
                        <li>Acceuil</li>
                        <li>Services</li>
                        <li>Portofolio</li>
                        <li>Me contacter</li>
                        <li>Mentions légales</li>
                        <li>Politique de confidentialité</li>
                    </ul>
                </section>
                <section className="recent-projects">    
                    <h2>Mes dernières réalisations</h2>
                    <ul>
                        <li>Fresh Food</li>
                        <li>Restaurant Akhira</li>
                        <li>Espace bien-être</li>
                        <li>SEO</li>
                        <li>Création d'une API</li>
                        <li>Maquette d'un site</li>                    
                    </ul>
                </section>
            </div>    
            <div className="social-links">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <i className=" fa-github"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <i className=" fa-twitter"></i>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className=" fa-linkedin"></i>
                </a>
            </div>            
        </footer>
    );
};

export default Footer;