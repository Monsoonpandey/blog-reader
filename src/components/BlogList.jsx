import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BlogCard from './BlogCard';

const BlogList = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            // Add a slight delay for better UX perception
            await new Promise(resolve => setTimeout(resolve, 400));
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
            setBlogs(response.data);
            setError(null);
        } catch (err) {
            setError('We\'re experiencing a temporary issue loading articles. Please try again in a moment.');
            console.error('Error loading articles:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p className="loading-text">Loading our collection...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-state fade-in-up">
                <div className="error-icon">📚</div>
                <h3 className="error-title">Temporary Unavailability</h3>
                <p className="error-message">{error}</p>
                <div style={{ marginTop: '32px' }}>
                    <button onClick={fetchBlogs} className="btn">
                        Refresh Collection
                    </button>
                </div>
            </div>
        );
    }

    return (
        <section className="fade-in-up">
            <div style={{
                marginBottom: '40px',
                padding: '20px 24px',
                background: 'var(--white)',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid rgba(247, 202, 201, 0.2)',
                boxShadow: 'var(--shadow-subtle)'
            }}>
                <p style={{
                    textAlign: 'center',
                    color: 'var(--neutral-medium)',
                    fontSize: '16px',
                    fontWeight: '400'
                }}>
                    Displaying {blogs.length} articles in our collection
                </p>
            </div>
            <div style={{
                marginBottom: '40px',
                padding: '20px 24px',
                background: 'var(--white)',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid rgba(247, 202, 201, 0.2)',
                boxShadow: 'var(--shadow-subtle)'
            }}>
                <p style={{
                    textAlign: 'center',
                    color: 'var(--neutral-medium)',
                    fontSize: '16px',
                    fontWeight: '400'
                }}>
                    📚 Displaying {blogs.length} curated articles in our collection
                </p>
                </div>

            {blogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} />
            ))}
        </section>
    );
};

export default BlogList;