import { useState } from 'react';
import eventsData from '../data/events.json';
import { useModal } from '../context/useModal';
import './EventsPage.css';

interface EventData {
    id: string;
    name: string;
    category?: string;
    status?: string;
    date: string;
    venue: string;
    time?: string;
    description: string;
    highlights?: string[];
    posterUrl?: string;
    socialLink?: string;
    registerLink?: string;
}

const upcomingEvents = eventsData.upcomingEvents as EventData[];
const pastEvents = eventsData.pastEvents as EventData[];

export function EventsPage() {
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
    const { openJoinModal } = useModal();

    const displayedEvents =
        filter === 'upcoming'
            ? upcomingEvents
            : filter === 'past'
            ? pastEvents
            : [...upcomingEvents, ...pastEvents];

    return (
        <main className="dev-events-page">
            <div className="dev-events-page-container">
                {/* Header */}
                <div className="dev-events-page-header" data-reveal>
                    <div className="dev-page-badge">
                        <span className="dev-badge-dot" />
                        <span>SCHEDULE &amp; TIMELINE</span>
                    </div>

                    <h1 className="dev-page-title">
                        Events, Sprints &amp; <span className="highlight">Hackathons</span>
                    </h1>

                    <p className="dev-page-sub">
                        From flagship national hackathons and Git bootcamps to peer code reviews, explore our full engineering schedule and archived milestones.
                    </p>

                    {/* Filter Tabs */}
                    <div className="dev-events-filter-bar">
                        <button
                            className={`dev-events-tab ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All ({upcomingEvents.length + pastEvents.length})
                        </button>
                        <button
                            className={`dev-events-tab ${filter === 'upcoming' ? 'active' : ''}`}
                            onClick={() => setFilter('upcoming')}
                        >
                            Upcoming ({upcomingEvents.length})
                        </button>
                        <button
                            className={`dev-events-tab ${filter === 'past' ? 'active' : ''}`}
                            onClick={() => setFilter('past')}
                        >
                            Archive ({pastEvents.length})
                        </button>
                    </div>
                </div>

                {/* Upcoming Flagship Banner (Shown on All or Upcoming) */}
                {(filter === 'all' || filter === 'upcoming') && (
                    <div className="dev-flagship-card" data-reveal>
                        <div className="dev-flagship-tag">
                            <span className="dev-badge-dot" />
                            <span>NEXT INITIATIVE // IN DEVELOPMENT</span>
                        </div>

                        <div className="dev-flagship-content">
                            <div className="dev-flagship-text">
                                <h2 className="dev-flagship-title">Summer of CodeFest 3.0 &amp; Open Source Sprint</h2>
                                <p className="dev-flagship-desc">
                                    Our core team is architecting the next flagship multi-track hackathon, GSoC org proposal sprints, and open-source bootcamps. Join our community channels to get early-bird notifications when registrations launch.
                                </p>
                                <div className="dev-flagship-meta">
                                    <span className="dev-meta-pill">📅 Summer 2026</span>
                                    <span className="dev-meta-pill">📍 VIT Bhopal University &amp; Online</span>
                                    <span className="dev-meta-pill">⚡ 24-Hour Continuous Sprint</span>
                                </div>
                            </div>

                            <div className="dev-flagship-actions">
                                <button className="dev-flagship-btn-primary" onClick={openJoinModal}>
                                    <span>Get Notified First</span>
                                    <span>→</span>
                                </button>
                                <a
                                    href="https://discord.gg/dJAqk6xCZ"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="dev-flagship-btn-discord"
                                >
                                    <span>Join Discord</span>
                                    <span>↗</span>
                                </a>
                            </div>
                        </div>
                    </div>
                )}

                {/* Event Timeline List */}
                <div className="dev-events-full-list">
                    {displayedEvents.map((event) => {
                        const isUpcoming = upcomingEvents.some((u) => u.id === event.id);
                        return (
                            <article key={event.id} className="dev-event-full-card" data-reveal>
                                <div className="dev-event-card-top">
                                    <div className="dev-event-meta-col">
                                        <span className="dev-event-cat-tag">{event.category || 'EVENT'}</span>
                                        <time className="dev-event-date-large">{event.date}</time>
                                        <span className="dev-event-venue-text">{event.venue}</span>
                                        {event.time && (
                                            <span className="dev-event-time-text">{event.time}</span>
                                        )}
                                    </div>

                                    <div className="dev-event-main-col">
                                        <div className="dev-event-heading-bar">
                                            <h3 className="dev-event-main-title">{event.name}</h3>
                                            <span className={`dev-event-status ${isUpcoming ? 'is-upcoming' : 'is-completed'}`}>
                                                <span className="dev-status-indicator-dot" />
                                                {event.status || (isUpcoming ? 'Upcoming' : 'Completed')}
                                            </span>
                                        </div>

                                        <p className="dev-event-main-desc">{event.description}</p>

                                        {event.highlights && event.highlights.length > 0 && (
                                            <div className="dev-event-milestones">
                                                <span className="dev-milestones-title">Event Highlights &amp; Outcomes:</span>
                                                <ul className="dev-milestones-list">
                                                    {event.highlights.map((h, idx) => (
                                                        <li key={idx} className="dev-milestone-item">
                                                            <span className="dev-milestone-marker">▸</span>
                                                            <span>{h}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        <div className="dev-event-links-row">
                                            {event.registerLink && (
                                                <a
                                                    href={event.registerLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="dev-event-reg-btn"
                                                >
                                                    <span>Register for Event</span>
                                                    <span>→</span>
                                                </a>
                                            )}

                                            {event.socialLink && (
                                                <a
                                                    href={event.socialLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="dev-event-social-link"
                                                >
                                                    <span>View Official Post &amp; Archive</span>
                                                    <span>↗</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    {/* Optional Poster Thumbnail */}
                                    {event.posterUrl && (
                                        <div className="dev-event-poster-col">
                                            <img
                                                src={event.posterUrl}
                                                alt={`${event.name} banner`}
                                                className="dev-event-poster-thumb"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}

export default EventsPage;