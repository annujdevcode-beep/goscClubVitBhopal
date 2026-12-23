import { useModal } from '../../context/useModal';
import './CommunitySection.css';

interface PlatformData {
    name: string;
    description: string;
    icon: string;
    url: string;
    badge: string;
}

const platforms: PlatformData[] = [
    {
        name: 'GitHub Organization',
        description: 'Explore our open-source codebase, pick up beginner-friendly issues, and submit pull requests.',
        icon: '/Icons/Github.svg',
        url: 'https://github.com/GSOC-Innovators-Club',
        badge: 'CODE REPOSITORIES'
    },
    {
        name: 'Discord Community',
        description: 'Live developer chat, voice debug syncs, GSoC org discussion channels, and hackathon team matching.',
        icon: '/Icons/Discord_Logo.svg',
        url: 'https://discord.gg/dJAqk6xCZ',
        badge: 'ENGINEERING CHAT'
    },
    {
        name: 'LinkedIn Network',
        description: 'Alumni career insights, hackathon recaps, official faculty announcements, and industry connections.',
        icon: '/Icons/LinkedIn_Logo.svg',
        url: 'https://www.linkedin.com/company/gsoc-innovators/',
        badge: 'CAREER & ALUMNI'
    },
    {
        name: 'WhatsApp Broadcasts',
        description: 'Instant event alerts, workshop registration openings, and meeting notifications.',
        icon: '/Icons/Whatsapp_Logo.svg',
        url: 'https://chat.whatsapp.com/DQgyDQcimxoEfvKFRbZtQr',
        badge: 'BROADCASTS'
    }
];

export function CommunitySection() {
    const { openJoinModal } = useModal();

    return (
        <section className="dev-community-section" id="community-section">
            <div className="dev-community-container">
                {/* Header */}
                <div className="dev-community-header" data-reveal>
                    <span className="dev-community-eyebrow">// COMMUNITY ECOSYSTEM</span>
                    <h2 className="dev-community-title">
                        Connect with the <span className="highlight">Ecosystem</span>
                    </h2>
                    <p className="dev-community-sub">
                        Our members collaborate across Discord, review code on GitHub, and organize flagship events at VIT Bhopal.
                    </p>
                </div>

                {/* Platforms Grid */}
                <div className="dev-platforms-grid" data-reveal>
                    {platforms.map((platform) => (
                        <a
                            key={platform.name}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dev-platform-card"
                        >
                            <div className="dev-platform-top">
                                <div className="dev-platform-icon-wrap">
                                    <img src={platform.icon} alt="" className="dev-platform-icon" />
                                </div>
                                <span className="dev-platform-badge">{platform.badge}</span>
                            </div>

                            <h3 className="dev-platform-name">{platform.name}</h3>
                            <p className="dev-platform-desc">{platform.description}</p>

                            <div className="dev-platform-footer">
                                <span>Join Channel</span>
                                <span className="dev-platform-arrow">→</span>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Workflow Card & Join Button */}
                <div className="dev-workflow-card" data-reveal>
                    <div className="dev-workflow-step">
                        <span className="dev-step-num">01</span>
                        <div className="dev-step-text">
                            <strong>Fork a Repo</strong>
                            <span>Clone Talk-Space or the Blueprint from our GitHub</span>
                        </div>
                    </div>
                    <div className="dev-workflow-divider">→</div>
                    <div className="dev-workflow-step">
                        <span className="dev-step-num">02</span>
                        <div className="dev-step-text">
                            <strong>Claim an Issue</strong>
                            <span>Find tags like `good-first-issue` on our tracker</span>
                        </div>
                    </div>
                    <div className="dev-workflow-divider">→</div>
                    <div className="dev-workflow-step">
                        <span className="dev-step-num">03</span>
                        <div className="dev-step-text">
                            <strong>Submit PR</strong>
                            <span>Get peer reviews from senior developers and merge</span>
                        </div>
                    </div>

                    <button className="dev-workflow-join-btn" onClick={openJoinModal}>
                        <span>Join Channels</span>
                        <span>→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

export default CommunitySection;