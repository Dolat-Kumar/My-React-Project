import React, { useState } from 'react';
import { Link } from 'react-router-dom';


import './navbar.css';
import './navbarResponsive.css';
export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <header className="container">
                <Link to="/" className="logo">Educatoo</Link>
                <nav className="navigation">
                    <ul className={isMenuOpen ? 'active' : ''}>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/Admission">Admission</Link></li>
                        <li><Link to="/Courses">Courses</Link></li>
                        {/* <!-- Social links --> */}
                        {/* <!-- <li class="social-link">
                            <a href="#">Login</a>
                        </li> --> */}
                    </ul>
                </nav>
                <button className="menu" onClick={toggleMenu}>
                    <img src="/Menu.svg" alt="" />
                </button>
            </header>
        </>
    );
}






