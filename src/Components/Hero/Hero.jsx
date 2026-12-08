import React from 'react';
import heroCSS from './../Hero/Hero.module.css'

function Hero () {
    return (
        <div className={heroCSS.hero_wrapper} id="home">
            <div className={heroCSS.hero_content}>
                <h2>Furniture designed to live in harmony, creating distinctive and <br /> timeless spaces</h2>
                <a href="#">Discover now</a>
            </div>
            <span>Do you know what is your decor style?</span>
        </div>
    )
}

export default Hero