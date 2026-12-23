import { useEffect } from 'react';
import './JoinCommunityModal.css';

interface JoinCommunityModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface PrimaryCommunity {
    id: string;
    name: string;
    tag: string;
    desc: string;
    icon: string;
    url: string;
}

interface SecondaryConnect {
    id: string;
    name: string;
    icon: string;
    url: string;
}

const primaryCommunities: PrimaryCommunity[] = [
    {
        id: 'discord',
        name: 'Discord',
        tag: 'DEV CHAT & VOICE',
        desc: 'Active discussions, proposal reviews, voice rooms & sprint channels.',
        icon: '/Icons/Discord_Logo.svg',
        url: 'https://discord.gg/dJAqk6xCZ'
    },
    {
        id: 'whatsapp',
        name: 'WhatsApp',
        tag: 'COMMUNITY BROADCAST',
        desc: 'Instant updates for sessions, workshop alerts & fellowship deadlines.',
        icon: '/Icons/Whatsapp_Logo.svg',
        url: 'https://chat.whatsapp.com/DQgyDQcimxoEfvKFRbZtQr'
    }
];

const secondaryConnects: SecondaryConnect[] = [
    {
        id: 'github',
        name: 'GitHub',
        icon: '/Icons/Github.svg',
        url: 'https://github.com/GSOC-Innovators-Club'
    },
    {
        id: 'linkedin',
        name: 'LinkedIn',
        icon: '/Icons/LinkedIn_Logo.svg',
        url: 'https://www.linkedin.com/company/gsoc-innovators/'
    },
    {
        id: 'instagram',
        name: 'Instagram',
        icon: '/Icons/Instagram_Logo.svg',
        url: 'https://www.instagram.com/gsoc_innovators_club/'
    }
];

export function JoinCommunityModal({ isOpen, onClose }: JoinCommunityModalProps) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="dev-join-backdrop"
            onClick={onClose}
            aria-hidden={!isOpen}
        >
            <div
                className="dev-join-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dev-join-title"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile drag bar */}
                <div className="dev-join-grabber" aria-hidden="true" />

                {/* Header */}
                <div className="dev-join-header">
                    <div className="dev-join-title-wrap">
                        <div className="dev-join-eyebrow">
                            <span className="dev-join-dot" />
                            <span id="dev-join-title">JOIN THE COMMUNITY</span>
                        </div>
                        <p className="dev-join-subtitle">// build, learn &amp; contribute together</p>
                    </div>

                    <button
                        className="dev-join-close-btn"
                        onClick={onClose}
                        aria-label="Close community panel"
                        title="Close (Esc)"
                    >
                        <kbd className="dev-join-kbd">ESC</kbd>
                    </button>
                </div>

                {/* Supporting description */}
                <p className="dev-join-desc">
                    Connect with student developers, collaborate on open-source repositories, review pull requests, and prepare for Google Summer of Code.
                </p>

                {/* Primary Community Platforms (Visually Stronger) */}
                <div className="dev-join-primary-list" role="list">
                    {primaryCommunities.map((item) => (
                        <a
                            key={item.id}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dev-join-primary-card"
                            role="listitem"
                        >
                            <div className="dev-join-card-top">
                                <div className="dev-join-card-brand">
                                    <div className="dev-join-icon-box">
                                        <img
                                            src={item.icon}
                                            alt=""
                                            className="dev-join-icon"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                    <div className="dev-join-card-headings">
                                        <span className="dev-join-card-title">{item.name}</span>
                                        <span className="dev-join-card-tag">{item.tag}</span>
                                    </div>
                                </div>

                                <span className="dev-join-action-badge">
                                    Join Community <span className="dev-join-arrow">→</span>
                                </span>
                            </div>

                            <p className="dev-join-card-desc">{item.desc}</p>
                        </a>
                    ))}
                </div>

                {/* Secondary Connect Links */}
                <div className="dev-join-secondary-section">
                    <span className="dev-join-secondary-title">OTHER WAYS TO CONNECT</span>
                    <div className="dev-join-secondary-grid">
                        {secondaryConnects.map((conn) => (
                            <a
                                key={conn.id}
                                href={conn.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dev-join-secondary-item"
                            >
                                <img
                                    src={conn.icon}
                                    alt=""
                                    className="dev-join-sec-icon"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <span className="dev-join-sec-name">{conn.name}</span>
                                <span className="dev-join-sec-arrow" aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JoinCommunityModal;
