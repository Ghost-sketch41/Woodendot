import React from 'react'
import servicesCSS from './../Services/Services.module.css'

import icons1 from './../../assets/icons-1.svg'
import icons2 from './../../assets/icons-2.svg'
import icons3 from './../../assets/icons-3.svg'
import icons4 from './../../assets/icons-4.svg'

function Services () {
    return (
        <div className={`${servicesCSS.services_wrapper} section`}>
            <div className={servicesCSS.services_cards}>
                <div className={servicesCSS.services_card_white}>
                    <img src={icons1} alt="services-icon" />
                    <h2>DESIGN</h2>
                    <p>We create furniture pieces with personality, designed to transform your space.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className={servicesCSS.services_card}>
                    <img src={icons2} alt="services-icon" />
                    <h2>FOOTPRINT</h2>
                    <p>We are committed to look after what we love, nature.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className={servicesCSS.services_card_white}>
                    <img src={icons3} alt="services-icon" />
                    <h2>MADE</h2>
                    <p>Our local design, and production in the village of Iscar, Spain.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className={servicesCSS.services_card}>
                    <img src={icons4} alt="services-icon" />
                    <h2>WOOD</h2>
                    <p>Our characteristic and main material, and its unique and timeless attributes.</p>
                    <a href="#">Learn More</a>
                </div>
            </div>
        </div>
    )
}

export default Services