import React from 'react';
import './navbar.css';

function Navbar(){
    return(
        <nav className="navbar">
            <h1 className="navbar-title">Task Manager</h1>
            <ul className='elements'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
    );
}

export default Navbar;