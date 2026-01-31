import React from 'react';
import BlogList from '../components/BlogList';

const Blogs = () => {
    return (
        <div className="container" style={{ padding: '80px 0' }}>
            <header style={{ marginBottom: '48px' }} className="fade-in-up">
                <h1 style={{ marginBottom: '16px' }}>Article Library</h1>
                <p className="subtitle" style={{ fontSize: '18px' }}>
                    Browse our curated collection of insightful articles across various topics
                </p>
            </header>

            <div style={{
                marginBottom: '40px',
                padding: '24px',
                background: 'var(--gradient-soft)',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid rgba(247, 202, 201, 0.2)'
            }} className="fade-in-up">
                <p style={{
                    textAlign: 'center',
                    color: 'var(--serenity-dark)',
                    fontWeight: '500',
                    fontSize: '16px'
                }}>
                    💫 Click the heart icon to save articles to your bookmarks
                </p>
            </div>

            <BlogList />
        </div>
    );
};

export default Blogs;