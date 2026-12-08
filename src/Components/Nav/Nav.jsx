import React from 'react';
import navCSS from './../Nav/Nav.module.css'

import Logo from './../../assets/Logo.svg'

function Nav() {
    return (
        <div className={navCSS.nav_wrapper}>
            <ul>
                <li><a href="#home">Wooden Furniture</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#stories">Stories</a></li>
            </ul>
            <div>
                <img src={Logo} alt="logo" />
            </div>
        </div>
    )
}

export default Nav