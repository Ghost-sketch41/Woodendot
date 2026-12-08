import React from 'react'
import galleryCSS from './../Gallery/Gallery.module.css'

import icon1 from './../../assets/icon-1.svg'
import icon2 from './../../assets/icon-2.svg'
import icon3 from './../../assets/icon-3.svg'
import icon4 from './../../assets/icon-4.svg'
import images1 from './../../assets/images-1.jpg'
import images2 from './../../assets/images-2.png'
import images3 from './../../assets/images-3.png'
import images4 from './../../assets/images-4.png'

function Gallery () {
    return (
        <div className={`${galleryCSS.gallery_wrapper} section`}>
            <div className={galleryCSS.gallery_content}>
                <div className={galleryCSS.gallery_left}>
                    <div className={galleryCSS.gallery_item}>
                        <img src={icon1} alt="icon" />
                        <p>Free Shipping</p>
                    </div>
                    <div className={galleryCSS.gallery_item}>
                        <img src={icon2} alt="icon" />
                        <p>Awarded Product Design</p>
                    </div>
                    <div className={galleryCSS.gallery_item}>
                        <img src={icon3} alt="icon" />
                        <p>Ecofriendly Approach</p>
                    </div>
                    <div className={galleryCSS.gallery_item}>
                        <img src={icon4} alt="icon" />
                        <p>Crafted in Spain</p>
                    </div>
                </div>
                <div className={galleryCSS.gallery_right}>
                    <p>4.8 Star Reviews</p>
                </div>
            </div>
            <div>
                <img src={images1} alt="images" />
                <img src={images2} alt="images" />
                <img src={images3} alt="images" />
                <img src={images4} alt="images" />
            </div>
        </div>
    )
}

export default Gallery