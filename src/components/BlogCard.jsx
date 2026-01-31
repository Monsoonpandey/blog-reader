import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const BlogCard = ({ blog }) => {
    const { isFavorite, toggleFavorite } = useFavorites();

    const formatExcerpt = (text) => {
        if (text.length <= 200) return text;
        return text.substring(0, 200) + '...';
    };

    // Generate a random category for demo purposes
    const categories = ['Technology', 'Lifestyle', 'Business', 'Science', 'Culture', 'Health'];
    const randomCategory = categories[blog.id % categories.length];

    // Generate random reading time
    const readingTime = Math.max(3, Math.floor(blog.body.length / 200));

    return (
        <article className="blog-card fade-in-up">
            <div className="blog-card-header">
                <div style={{ flex: 1 }}>
                    <h2 className="blog-title">{blog.title}</h2>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        marginTop: '8px',
                        color: 'var(--neutral-light)',
                        fontSize: '15px',
                        flexWrap: 'wrap'
                    }}>
                        <span style={{
                            background: 'rgba(146, 168, 209, 0.1)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            color: 'var(--serenity-dark)',
                            fontSize: '13px',
                            fontWeight: '500'
                        }}>
                            {randomCategory}
                        </span>
                        <span>•</span>
                        <span>⏱️ {readingTime} min read</span>
                        <span>•</span>
                        <span>📖 Article</span>
                    </div>
                </div>

                <button
                    onClick={() => toggleFavorite(blog)}
                    className={`favorite-btn ${isFavorite(blog.id) ? 'active' : ''}`}
                    aria-label={isFavorite(blog.id) ? 'Remove bookmark' : 'Add to bookmarks'}
                    title={isFavorite(blog.id) ? 'Bookmarked' : 'Bookmark this article'}
                >
                    {isFavorite(blog.id) ? '❤️' : '🤍'}
                </button>
            </div>

            <p className="blog-excerpt">
                {formatExcerpt(blog.body)}
            </p>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '24px',
                borderTop: '1px solid rgba(247, 202, 201, 0.2)'
            }}>
                <Link
                    to={`/blog/${blog.id}`}
                    className="btn btn-secondary"
                    style={{ padding: '12px 28px', fontSize: '15px' }}
                >
                    Continue Reading
                </Link>

                <span style={{
                    color: 'var(--neutral-light)',
                    fontSize: '14px',
                    fontWeight: '400'
                }}>
                    {/* Removed ID display */}
                    From our collection
                </span>
            </div>
        </article>
    );
};

export default BlogCard;