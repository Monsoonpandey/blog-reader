import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFavorites } from '../context/FavoritesContext';

const BlogDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isFavorite, toggleFavorite } = useFavorites();

    useEffect(() => {
        fetchArticleDetails();
    }, [id]);

    const fetchArticleDetails = async () => {
        try {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 500));
            const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
            setArticle(response.data);
            setError(null);
        } catch (err) {
            setError('We encountered an issue retrieving this article. Please try again or return to our collection.');
            console.error('Error loading article:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleGoBack = () => {
        navigate(-1);
    };

    if (loading) {
        return (
            <div className="container" style={{ padding: '120px 0' }}>
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p className="loading-text">Preparing your reading experience...</p>
                </div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="container" style={{ padding: '100px 0' }}>
                <div className="error-state fade-in-up">
                    <div className="error-icon">📄</div>
                    <h3 className="error-title">Article Unavailable</h3>
                    <p className="error-message">
                        {error || 'The requested article is currently unavailable in our collection.'}
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        justifyContent: 'center',
                        marginTop: '32px',
                        flexWrap: 'wrap'
                    }}>
                        <button onClick={handleGoBack} className="btn btn-outline">
                            Go Back
                        </button>
                        <button onClick={fetchArticleDetails} className="btn">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Generate category based on article ID
    const categories = ['Technology', 'Lifestyle', 'Business', 'Science', 'Culture', 'Health'];
    const category = categories[article.id % categories.length];

    // Calculate reading time
    const readingTime = Math.max(5, Math.floor(article.body.length / 200));

    return (
        <div className="container blog-details-container fade-in-up">
            <article className="card" style={{ padding: '60px' }}>
                <header className="blog-details-header">
                    <div className="blog-meta">
                        <span className="meta-item">
                            <span style={{ color: 'var(--serenity)' }}>📂</span>
                            {category}
                        </span>
                        <span className="meta-item">
                            <span style={{ color: 'var(--rose-quartz-dark)' }}>⏱️</span>
                            {readingTime} min read
                        </span>
                        <span className="meta-item">
                            <span style={{ color: 'var(--accent-mint)' }}>📖</span>
                            In-depth Article
                        </span>
                        <button
                            onClick={() => toggleFavorite(article)}
                            className={`favorite-btn ${isFavorite(article.id) ? 'active' : ''}`}
                            style={{ marginLeft: 'auto' }}
                            aria-label={isFavorite(article.id) ? 'Remove from bookmarks' : 'Add to bookmarks'}
                        >
                            {isFavorite(article.id) ? '❤️' : '🤍'}
                        </button>
                    </div>

                    <h1 style={{
                        fontSize: '2.5rem',
                        lineHeight: '1.2',
                        marginBottom: '20px',
                        color: 'var(--neutral-dark)'
                    }}>
                        {article.title}
                    </h1>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        color: 'var(--neutral-light)',
                        fontSize: '16px'
                    }}>
                        <span>📚</span>
                        <span>From our curated collection • Published recently</span>
                    </div>
                </header>

                <main className="blog-content">
                    <p>
                        {article.body}
                    </p>
                    <p>
                        This article continues with additional insights and perspectives on the topic,
                        providing readers with comprehensive understanding and valuable takeaways
                        for practical application.
                    </p>
                    <p>
                        Further exploration reveals nuanced aspects worth considering, offering
                        readers an opportunity to deepen their knowledge and engage with the
                        subject matter on multiple levels.
                    </p>

                    <div style={{
                        marginTop: '40px',
                        padding: '20px',
                        background: 'rgba(247, 202, 201, 0.05)',
                        borderRadius: 'var(--border-radius-md)',
                        borderLeft: '4px solid var(--rose-quartz)'
                    }}>
                        <p style={{
                            fontStyle: 'italic',
                            color: 'var(--neutral-medium)',
                            fontSize: '16px'
                        }}>
                            "The most meaningful articles are those that not only inform but also inspire
                            new ways of thinking and understanding."
                        </p>
                    </div>
                </main>

                <footer style={{
                    marginTop: '60px',
                    paddingTop: '40px',
                    borderTop: '1px solid rgba(247, 202, 201, 0.3)'
                }}>
                    <div style={{
                        marginBottom: '32px',
                        padding: '24px',
                        background: 'linear-gradient(135deg, rgba(146, 168, 209, 0.03), rgba(247, 202, 201, 0.03))',
                        borderRadius: 'var(--border-radius-md)',
                        textAlign: 'center'
                    }}>
                        <p style={{
                            color: 'var(--serenity-dark)',
                            fontWeight: '500',
                            fontSize: '16px',
                            marginBottom: '12px'
                        }}>
                            Found this article insightful?
                        </p>
                        <button
                            onClick={() => toggleFavorite(article)}
                            className={`btn ${isFavorite(article.id) ? 'btn-secondary' : ''}`}
                            style={{
                                padding: '12px 32px',
                                fontSize: '15px'
                            }}
                        >
                            {isFavorite(article.id) ? '✓ Bookmarked' : 'Bookmark This Article'}
                        </button>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '20px'
                    }}>
                        <div>
                            <p style={{
                                color: 'var(--neutral-light)',
                                fontSize: '15px',
                                marginBottom: '12px'
                            }}>
                                Article Navigation
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <button onClick={handleGoBack} className="btn btn-outline">
                                    ← Return to Library
                                </button>
                                <button
                                    onClick={() => navigate('/favorites')}
                                    className="btn btn-outline"
                                >
                                    View Bookmarks
                                </button>
                            </div>
                        </div>

                        <div>
                            <p style={{
                                color: 'var(--neutral-light)',
                                fontSize: '15px',
                                marginBottom: '12px',
                                textAlign: 'right'
                            }}>
                                Continue Exploring
                            </p>
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                                <button
                                    onClick={() => navigate('/blogs')}
                                    className="btn"
                                >
                                    Browse More Articles
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Additional metadata footer */}
                    <div style={{
                        marginTop: '40px',
                        padding: '20px',
                        background: 'rgba(245, 240, 246, 0.5)',
                        borderRadius: 'var(--border-radius-md)',
                        border: '1px solid rgba(247, 202, 201, 0.2)',
                        fontSize: '14px',
                        color: 'var(--neutral-medium)',
                        textAlign: 'center'
                    }}>
                        <p>
                            This article is part of our curated collection • Estimated reading time: {readingTime} minutes
                        </p>
                    </div>
                </footer>
            </article>
        </div>
    );
};

export default BlogDetails;