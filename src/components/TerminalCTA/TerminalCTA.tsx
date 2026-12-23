import React, { useState } from 'react';
import { useModal } from '../../context/useModal';
import './TerminalCTA.css';

const socialPills = [
    { name: 'GitHub', icon: '/Icons/Github.svg', url: 'https://github.com/GSOC-Innovators-Club' },
    { name: 'Discord', icon: '/Icons/Discord_Logo.svg', url: 'https://discord.gg/dJAqk6xCZ' },
    { name: 'LinkedIn', icon: '/Icons/LinkedIn_Logo.svg', url: 'https://www.linkedin.com/company/gsoc-innovators/' },
    { name: 'WhatsApp', icon: '/Icons/Whatsapp_Logo.svg', url: 'https://chat.whatsapp.com/DQgyDQcimxoEfvKFRbZtQr' },
    { name: 'Instagram', icon: '/Icons/Instagram_Logo.svg', url: 'https://www.instagram.com/gsoc_innovators_club/' },
];

export const TerminalCTA: React.FC = () => {
    const { openJoinModal } = useModal();
    const [copied, setCopied] = useState(false);
    const commandText = 'git clone https://github.com/GSOC-Innovators-Club/community.git';

    const handleCopy = () => {
        navigator.clipboard.writeText(commandText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="dev-cta-section" data-reveal>
            <div className="dev-cta-container">
                <div className="dev-cta-card">
                    {/* Header Eyebrow */}
                    <div className="dev-cta-badge">
                        <span className="dev-cta-dot" />
                        <span>OPEN FOR CONTRIBUTION</span>
                    </div>

                    {/* Headline */}
                    <h2 className="dev-cta-title">
                        Your first contribution <span className="highlight">starts here.</span>
                    </h2>

                    {/* Description */}
                    <p className="dev-cta-subtitle">
                        Explore our repositories, pick an open issue, submit a pull request, and start building production code with fellow engineers.
                    </p>

                    {/* Interactive CLI Command Box */}
                    <div className="dev-cta-cmd-box">
                        <span className="dev-cta-prompt">$</span>
                        <code className="dev-cta-cmd">{commandText}</code>
                        <button
                            className="dev-cta-copy-btn"
                            onClick={handleCopy}
                            title="Copy clone command"
                            aria-label="Copy clone command"
                        >
                            {copied ? '✓ Copied' : 'Copy'}
                        </button>
                    </div>

                    {/* Dual Main Actions */}
                    <div className="dev-cta-actions">
                        <a
                            href="https://github.com/GSOC-Innovators-Club"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dev-cta-btn-primary"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                            <span>View GitHub</span>
                            <span className="dev-cta-arrow">→</span>
                        </a>

                        <button
                            className="dev-cta-btn-secondary"
                            onClick={openJoinModal}
                        >
                            <span>Start Contributing</span>
                        </button>
                    </div>

                    {/* Community Platforms Strip */}
                    <div className="dev-cta-social-strip">
                        <span className="dev-social-strip-label">Join channels:</span>
                        <div className="dev-social-pills-wrap">
                            {socialPills.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="dev-social-chip"
                                    title={s.name}
                                >
                                    <img src={s.icon} alt="" className="dev-social-icon" />
                                    <span>{s.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TerminalCTA;
