import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import BlogCard from '../components/BlogCard';

const Favorites = () => {
    const { favorites } = useFavorites();

    if (favorites.length === 0) {
        return (
            <div className="container" style={{ padding: '120px 0' }}>
                <div className="empty-state fade-in-up">
                    <div className="empty-state-icon">📚</div>
                    <h2 className="empty-state-title">Your Reading List Awaits</h2>
                    <p className="empty-state-description">
                        Articles you bookmark will appear here, creating your personal library of
                        meaningful content to revisit and enjoy at your convenience.
                    </p>
                    <div style={{ marginTop: '40px' }}>
                        <Link to="/blogs" className="btn" style={{ padding: '16px 40px' }}>
                            Explore Articles
                        </Link>
                    </div>
                    <div style={{
                        marginTop: '40px',
                        padding: '24px',
                        background: 'var(--gradient-soft)',
                        borderRadius: 'var(--border-radius-md)',
                        border: '1px solid rgba(247, 202, 201, 0.2)'
                    }}>
                        <p style={{
                            fontSize: '15px',
                            color: 'var(--serenity-dark)',
                            textAlign: 'center',
                            fontWeight: '400'
                        }}>
                            Click the heart icon on any article to add it to your bookmarks
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '80px 0' }}>
            <header className="fade-in-up" style={{ marginBottom: '48px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    flexWrap: 'wrap',
                    gap: '20px'
                }}>
                    <h1>Bookmarked Articles</h1>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                    }}>
                        <span style={{
                            background: 'linear-gradient(135deg, var(--rose-quartz), var(--rose-quartz-dark))',
                            color: 'var(--neutral-dark)',
                            padding: '8px 20px',
                            borderRadius: '20px',
                            fontSize: '15px',
                            fontWeight: '500',
                            boxShadow: '0 4px 15px rgba(247, 202, 201, 0.3)'
                        }}>
                            {favorites.length} {favorites.length === 1 ? 'Article' : 'Articles'}
                        </span>
                    </div>
                </div>
                <p className="subtitle" style={{ fontSize: '18px' }}>
                    Your curated collection of saved articles for meaningful reading
                </p>
            </header>

            {favorites.length >= 5 && (
                <div className="fade-in-up" style={{
                    marginBottom: '40px',
                    padding: '24px',
                    background: 'linear-gradient(135deg, rgba(146, 168, 209, 0.05), rgba(247, 202, 201, 0.05))',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid rgba(146, 168, 209, 0.1)',
                    textAlign: 'center'
                }}>
                    <p style={{
                        color: 'var(--serenity-dark)',
                        fontWeight: '500',
                        fontSize: '16px'
                    }}>
                        ✨ Well done! You've built a thoughtful collection of {favorites.length} articles
                    </p>
                </div>
            )}

            <section>
                {favorites.map((blog, index) => (
                    <div
                        key={blog.id}
                        className="fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <BlogCard blog={blog} />
                    </div>
                ))}
            </section>

            <div className="fade-in-up" style={{
                marginTop: '64px',
                paddingTop: '40px',
                borderTop: '1px solid rgba(247, 202, 201, 0.2)',
                textAlign: 'center'
            }}>
                <p style={{
                    color: 'var(--neutral-medium)',
                    marginBottom: '28px',
                    fontSize: '17px'
                }}>
                    Continue discovering more insightful content
                </p>
                <Link to="/blogs" className="btn btn-outline" style={{ padding: '14px 36px', fontSize: '16px' }}>
                    Discover More
                </Link>
            </div>
        </div>
    );
};

export default Favorites;