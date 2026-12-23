import { useEffect } from 'react';
import './FollowUsModal.css';

interface FollowUsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface SocialPlatform {
    id: string;
    name: string;
    handle: string;
    icon: string;
    url: string;
}

const platforms: SocialPlatform[] = [
    {
        id: 'github',
        name: 'GitHub',
        handle: 'GSOC-Innovators-Club',
        icon: '/Icons/Github.svg',
        url: 'https://github.com/GSOC-Innovators-Club'
    },
    {
        id: 'discord',
        name: 'Discord',
        handle: 'gsoc-mera-club // dev',
        icon: '/Icons/Discord_Logo.svg',
        url: 'https://discord.gg/dJAqk6xCZ'
    },
    {
        id: 'linkedin',
        name: 'LinkedIn',
        handle: 'gsoc-innovators',
        icon: '/Icons/LinkedIn_Logo.svg',
        url: 'https://www.linkedin.com/company/gsoc-innovators/'
    },
    {
        id: 'instagram',
        name: 'Instagram',
        handle: '@gsoc_innovators_club',
        icon: '/Icons/Instagram_Logo.svg',
        url: 'https://www.instagram.com/gsoc_innovators_club/'
    },
    {
        id: 'whatsapp',
        name: 'WhatsApp',
        handle: 'Community Announcement',
        icon: '/Icons/Whatsapp_Logo.svg',
        url: 'https://chat.whatsapp.com/DQgyDQcimxoEfvKFRbZtQr'
    }
];

export function FollowUsModal({ isOpen, onClose }: FollowUsModalProps) {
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
            className="dev-follow-backdrop"
            onClick={onClose}
            aria-hidden={!isOpen}
        >
            <div
                className="dev-follow-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dev-follow-title"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile drag bar */}
                <div className="dev-follow-grabber" aria-hidden="true" />

                {/* Panel Header */}
                <div className="dev-follow-header">
                    <div className="dev-follow-title-wrap">
                        <div className="dev-follow-eyebrow">
                            <span className="dev-follow-dot" />
                            <span id="dev-follow-title">FOLLOW US</span>
                        </div>
                        <p className="dev-follow-subtitle">// connect with the community</p>
                    </div>

                    <button
                        className="dev-follow-close-btn"
                        onClick={onClose}
                        aria-label="Close social menu"
                        title="Close (Esc)"
                    >
                        <kbd className="dev-follow-kbd">ESC</kbd>
                    </button>
                </div>

                {/* Developer Social Links List */}
                <div className="dev-follow-list" role="list">
                    {platforms.map((platform) => (
                        <a
                            key={platform.id}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dev-follow-item"
                            role="listitem"
                        >
                            <div className="dev-follow-item-left">
                                <div className="dev-follow-icon-box">
                                    <img
                                        src={platform.icon}
                                        alt=""
                                        className="dev-follow-icon"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <div className="dev-follow-meta">
                                    <span className="dev-follow-name">{platform.name}</span>
                                    <span className="dev-follow-handle">{platform.handle}</span>
                                </div>
                            </div>

                            <span className="dev-follow-arrow" aria-hidden="true">→</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default FollowUsModal;
