import React from 'react'
import brandCSS from './../Brand/Brand.module.css'

import brandimg from './../../assets/brand.png'

function Brand () {
    return (
        <div className={`${brandCSS.brand_wrapper} section`}>
            <h5>Those who are talking about us...</h5>
            <img src={brandimg} alt="brand-img" />
        </div>
    )
}

export default Brand