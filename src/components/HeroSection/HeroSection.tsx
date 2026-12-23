import { useNavigate } from 'react-router-dom';
import { useModal } from '../../context/useModal';
import { CodeLab } from './CodeLab';
import './HeroSection.css';

interface StatItem {
    id: string;
    num: string;
    label: string;
    detail: string;
}

const stats: StatItem[] = [
    { id: 'repos', num: '05+', label: 'Open Source Repos', detail: 'production-grade' },
    { id: 'contributors', num: '100+', label: 'Active Contributors', detail: 'engineering cohort' },
    { id: 'events', num: '04', label: 'Flagship Hackathons', detail: 'national scale' },
    { id: 'participants', num: '350+', label: 'Sprint Participants', detail: 'across campus' },
];

export function HeroSection() {
    const { openJoinModal } = useModal();
    const navigate = useNavigate();

    return (
        <section className="dev-hero-section">
            <div className="dev-hero-container">
                {/* Top Badge: System Status */}
                <div className="dev-hero-badge-row">
                    <div className="dev-hero-status-pill">
                        <span className="dev-pulse-dot" />
                        <span className="dev-status-text">OPEN SOURCE • BUILD • SHIP</span>
                        <span className="dev-status-divider">|</span>
                        <span className="dev-status-sub">GSoC Cohort Active</span>
                    </div>
                </div>

                {/* Main Hero Split: Left Content + Right Interactive Terminal */}
                <div className="dev-hero-grid">
                    {/* Left: Engineering Manifesto Headline */}
                    <div className="dev-hero-content">
                        <h1 className="dev-hero-title">
                            Build. Contribute. Ship.
                        </h1>

                        <p className="dev-hero-description">
                            We are an open-source engineering collective at VIT Bhopal. We build real software, review code collaboratively, and prepare developers for Google Summer of Code, LFX Mentorship, and high-impact software engineering.
                        </p>

                        <div className="dev-hero-cta-row">
                            <button
                                className="dev-hero-btn-primary"
                                onClick={() => navigate('/projects')}
                            >
                                <span>Explore Projects</span>
                                <span className="dev-cta-icon">→</span>
                            </button>

                            <button
                                className="dev-hero-btn-secondary"
                                onClick={openJoinModal}
                            >
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                                <span>Join the Community</span>
                            </button>

                            <a
                                href="https://github.com/GSOC-Innovators-Club"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-hero-btn-gh"
                                title="Visit GitHub Org"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                </svg>
                                <span>Star Org</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Polished Terminal Snippet */}
                    <div className="dev-hero-right" data-reveal>
                        <CodeLab />
                    </div>
                </div>

                {/* Developer Stats Telemetry Strip */}
                <div className="dev-stats-strip" data-reveal>
                    <div className="dev-stats-grid">
                        {stats.map((stat, idx) => (
                            <div key={stat.id} className="dev-stat-card">
                                <div className="dev-stat-header">
                                    <span className="dev-stat-number">{stat.num}</span>
                                    <span className="dev-stat-idx">0{idx + 1}</span>
                                </div>
                                <span className="dev-stat-label">{stat.label}</span>
                                <span className="dev-stat-detail">{stat.detail}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
