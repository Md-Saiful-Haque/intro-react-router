import React from 'react';
import { Link, NavLink } from 'react-router';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h2>this is header</h2>
            <nav>
            {/* <a href="/">Home</a>
            <a href="/mobile">Mobiles</a>
            <a href="/laptop">Laptop</a> */}
            <NavLink to="/">Home</NavLink>
            <NavLink to="/mobile">Mobiles</NavLink>
            <NavLink to="/laptop">Laptop</NavLink>
            <NavLink to="/users">Users</NavLink>
            <NavLink to="/users2">Users2</NavLink>
            <NavLink to="/posts">Posts</NavLink>
            </nav>
        </div>
    );
};

export default Header;