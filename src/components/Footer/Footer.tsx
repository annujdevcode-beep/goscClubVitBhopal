import { Link } from 'react-router-dom';
import './Footer.css';

const socialLinks = [
    { name: 'GitHub', icon: '/Icons/Github.svg', url: 'https://github.com/GSOC-Innovators-Club' },
    { name: 'Discord', icon: '/Icons/Discord_Logo.svg', url: 'https://discord.gg/dJAqk6xCZ' },
    { name: 'LinkedIn', icon: '/Icons/LinkedIn_Logo.svg', url: 'https://www.linkedin.com/company/gsoc-innovators/' },
    { name: 'Instagram', icon: '/Icons/Instagram_Logo.svg', url: 'https://www.instagram.com/gsoc_innovators_club/' },
];

export function Footer() {
    return (
        <footer className="dev-footer">
            <div className="dev-footer-container">
                {/* Main 4-Column Footer */}
                <div className="dev-footer-top">
                    {/* Brand Column */}
                    <div className="dev-footer-brand-col">
                        <div className="dev-footer-logo-row">
                            <img
                                src="/Logos/ClubLogo.png"
                                alt="GSoC Mera Club Logo"
                                className="dev-footer-logo"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className="dev-footer-brand-text">
                                <span className="dev-footer-brand-name">GSoC Mera Club</span>
                                <span className="dev-footer-brand-tag">vit-bhopal // engineering-org</span>
                            </div>
                        </div>

                        <p className="dev-footer-bio">
                            An open-source student developer collective dedicated to building real software, contributing to global codebases, and preparing engineers for Google Summer of Code.
                        </p>

                        {/* System Status Indicator */}
                        <div className="dev-system-status">
                            <span className="dev-system-dot" />
                            <span className="dev-system-status-text">All systems operational // uptime 99.98%</span>
                        </div>
                    </div>

                    {/* Navigation Links Column */}
                    <div className="dev-footer-col">
                        <span className="dev-footer-col-title">// NAVIGATION</span>
                        <div className="dev-footer-links-list">
                            <Link to="/" className="dev-footer-link">Home</Link>
                            <Link to="/about" className="dev-footer-link">About</Link>
                            <Link to="/projects" className="dev-footer-link">Projects</Link>
                            <Link to="/events" className="dev-footer-link">Events &amp; Timeline</Link>
                            <Link to="/contributors" className="dev-footer-link">Contributors</Link>
                            <Link to="/resources" className="dev-footer-link">Open Source Resources</Link>
                        </div>
                    </div>

                    {/* Community & Repositories Column */}
                    <div className="dev-footer-col">
                        <span className="dev-footer-col-title">// ECOSYSTEM</span>
                        <div className="dev-footer-links-list">
                            <a
                                href="https://github.com/GSOC-Innovators-Club"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-footer-link"
                            >
                                GitHub Organization ↗
                            </a>
                            <a
                                href="https://github.com/GSOC-Innovators-Club/Talk-Space"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-footer-link"
                            >
                                Talk Space (P2P WebRTC) ↗
                            </a>
                            <a
                                href="https://summerofcode.withgoogle.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-footer-link"
                            >
                                Google Summer of Code ↗
                            </a>
                            <a
                                href="https://vitbhopal.ac.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-footer-link"
                            >
                                VIT Bhopal University ↗
                            </a>
                        </div>
                    </div>

                    {/* Contact & Socials Column */}
                    <div className="dev-footer-col">
                        <span className="dev-footer-col-title">// CONNECT</span>
                        <a
                            href="mailto:gsocinnovators.queries@gmail.com"
                            className="dev-footer-email-link"
                        >
                            <span className="dev-footer-email-icon">✉</span>
                            <span>gsocinnovators.queries@gmail.com</span>
                        </a>

                        <div className="dev-footer-socials-row">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="dev-footer-social-btn"
                                    aria-label={s.name}
                                    title={s.name}
                                >
                                    <img src={s.icon} alt="" className="dev-social-btn-icon" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: Copyright & Tech Details */}
                <div className="dev-footer-bottom">
                    <div className="dev-footer-bottom-left">
                        <span>© {new Date().getFullYear()} GSoC Mera Club, VIT Bhopal. Built by the student engineering community.</span>
                    </div>

                    <div className="dev-footer-tech-stack">
                        <span>Built with React 19 · TypeScript · Open Source · MIT Licensed</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
