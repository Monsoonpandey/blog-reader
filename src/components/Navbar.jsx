import React from 'react';
import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const Navbar = () => {
    const { favorites } = useFavorites();

    return (
        <nav className="navbar">
            <div className="container">
                <a href="/" className="logo">
                    <div className="logo-icon">📖</div>
                    <div className="logo-text">Blog Reader</div>
                </a>

                <ul className="nav-links">
                    <li>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/blogs"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            Library
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/favorites"
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            Bookmarks
                            {favorites.length > 0 && (
                                <span className="favorites-badge">{favorites.length}</span>
                            )}
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;