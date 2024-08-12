import React from 'react';
import { Link } from 'react-router-dom';
import logo from './assets/onespoonlogo.jpeg';
import '../styles/Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <img src={logo} alt="One Spoon Logo" className="logo" />
            <span className="site-title">One Spoon</span>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/recipe-categories">Recipe Categories</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/about-us">About Us</Link></li>
            </ul>
            <div className='navbar-right'>
                <div className="search-container">
                    <input type="text" placeholder="Search..." className="search-input" />
                    <span className="search-icon">&#128269;</span> 
                </div>
                <Link to="/sign-in-sign-up">
                    <button className="sign-in-button">Sign In</button>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
