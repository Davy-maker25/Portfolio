import React from 'react';
import './Header.css';
import logo from '../logo.svg';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">               
                <nav className="nav">
                    <h2>John Doe</h2>
                    <img src={logo} alt="Menu Icon" className="menu-icon" />
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/services">About</a></li>
                        <li><a href="/projects">Projects</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/Notices">Legal Notice</a></li>
                    </ul>
                </nav>                
            </div>
        </header>
    );
};

export default Header;