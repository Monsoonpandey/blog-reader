import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const features = [
        {
            icon: '📖',
            title: 'Curated Collection',
            description: 'Discover thoughtfully selected articles across diverse subjects, presented in an elegant reading environment.'
        },
        {
            icon: '💫',
            title: 'Personal Library',
            description: 'Save meaningful articles to your personal collection for future reference and deeper exploration.'
        },
        {
            icon: '🎨',
            title: 'Beautiful Interface',
            description: 'Experience reading in a visually pleasing environment designed to enhance focus and enjoyment.'
        },
        {
            icon: '⚡',
            title: 'Seamless Experience',
            description: 'Enjoy instant access across all your devices with our responsive, performance-optimized platform.'
        },
        {
            icon: '🔒',
            title: 'Privacy First',
            description: 'Your reading history and saved articles remain private and stored locally on your device.'
        },
        {
            icon: '✨',
            title: 'Intuitive Design',
            description: 'Navigate effortlessly through our carefully crafted user interface designed for optimal usability.'
        }
    ];

    const stats = [
        { number: '100+', label: 'Quality Articles' },
        { number: '24/7', label: 'Access Available' },
        { number: 'Zero', label: 'Distractions' },
        { number: 'Unlimited', label: 'Bookmarks' }
    ];

    return (
        <div className="container" style={{ padding: '100px 0' }}>
            {/* Hero Section */}
            <section className="text-center mb-24 fade-in-up">
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{
                        marginBottom: '24px',
                        background: 'linear-gradient(135deg, var(--rose-quartz-dark), var(--serenity))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        display: 'inline-block'
                    }}>
                        Curated Reading,
                        <br />
                        Elevated Experience
                    </h1>
                    <p className="subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        A sophisticated platform for discovering, saving, and enjoying quality articles in a beautifully designed environment.
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '16px',
                    justifyContent: 'center',
                    marginTop: '48px',
                    flexWrap: 'wrap'
                }}>
                    <Link to="/blogs" className="btn">
                        Explore Our Library
                    </Link>
                    <Link to="/favorites" className="btn btn-secondary">
                        View Bookmarks
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ marginBottom: '100px' }}>
                <h2 className="text-center mb-16" style={{ color: 'var(--neutral-dark)' }}>
                    Designed for the Discerning Reader
                </h2>

                <div className="feature-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section fade-in-up">
                <div>
                    <h2 style={{ marginBottom: '16px', color: 'var(--neutral-dark)' }}>
                        Our Commitment to Excellence
                    </h2>
                    <p style={{
                        color: 'var(--neutral-medium)',
                        fontSize: '18px',
                        maxWidth: '500px',
                        margin: '0 auto 48px',
                        lineHeight: '1.6'
                    }}>
                        Quality reading experiences, beautifully delivered
                    </p>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-item">
                            <div className="stat-number">{stat.number}</div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Final CTA */}
            <section className="text-center fade-in-up" style={{ marginTop: '80px' }}>
                <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
                    <h3 style={{ marginBottom: '16px', color: 'var(--neutral-dark)' }}>
                        Begin Your Reading Journey Today
                    </h3>
                    <p style={{
                        color: 'var(--neutral-medium)',
                        marginBottom: '32px',
                        fontSize: '18px'
                    }}>
                        Join readers who appreciate both substance and style in their digital reading experience.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/blogs" className="btn" style={{ padding: '16px 40px' }}>
                            Start Reading
                        </Link>
                        <Link to="/favorites" className="btn btn-outline" style={{ padding: '16px 40px' }}>
                            See Bookmarks
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;