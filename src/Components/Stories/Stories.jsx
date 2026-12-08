import React from 'react'
import storiesCSS from './../Stories/Stories.module.css'

import stories1 from './../../assets/stories-1.jpg'
import stories2 from './../../assets/stories-2.jpg'
import stories3 from './../../assets/stories-3.jpg'
import stories4 from './../../assets/stories-4.jpg'
import stories5 from './../../assets/stories-5.jpg'
import certificates from './../../assets/certificates.svg'

function Stories () {
    return (
        <div className={`${storiesCSS.stories_wrapper} section`} id="stories">
           <div className={storiesCSS.stories_item_left}>
                <div>
                    <h2 className={storiesCSS.title_left}>Cloe</h2>
                    <p className={storiesCSS.subtitle_left}>Modular Storage System</p>
                    <p className={storiesCSS.price_left}>From $1.176</p>
                    <p className={storiesCSS.text_left}>An <i>expansive</i> way to furnish your space exactly how you need it and like it. Transform it in exactly what you need like a bookshelf, tv stand or show rack, you pick.</p>
                    <a href="#">Shop now</a>
                </div>
                <img src={stories1} alt="stories-img" />
           </div>
           <div className={storiesCSS.stories_item_right}>
                <img src={stories2} alt="stories-img" />
                <div>
                    <h2 className={storiesCSS.title_right}>Pelican</h2>
                    <p className={storiesCSS.subtitle_right}>Shelves with hidden hooks</p>
                    <p className={storiesCSS.price_right}>From $89</p>
                    <p className={storiesCSS.text_right}>Store or exhibit your favorite objects in the entrance hall, modern hallways, living rooms and bedrooms with a decorative and minimalist touch.</p>
                    <p className={storiesCSS.size_right}>+ 3 sizes, + 5 color finishes</p>
                    <a href="#">Shop now</a>
                </div>
           </div>
           <div className={storiesCSS.stories_item_left}>
                <div>
                    <span>New Favorite!</span>
                    <h2 className={storiesCSS.title_left}>Alada</h2>
                    <p className={storiesCSS.subtitle_left}>Floating folding desk</p>
                    <p className={storiesCSS.price_left}>From $534</p>
                    <p className={storiesCSS.text_left}>A timeless and discreet folding desk that seamlessly transforms into a decorative shelf in seconds.</p>
                    <p className={storiesCSS.size_left}>+ 4 color finishes</p>
                    <a href="#">Shop now</a>
                </div>
                <img src={stories3} alt="stories-img" />
           </div>
           <div className={storiesCSS.stories_item_right}>
                <img src={stories4} alt="stories-img" />
                <div>
                    <h2 className={storiesCSS.title_right}>Alba Collection</h2>
                    <p className={storiesCSS.subtitle_right}>Modular bedside table & shelf</p>
                    <p className={storiesCSS.price_right}>From $272</p>
                    <p className={storiesCSS.text_right}>A versatile and modular piece with a sculptural touch that can be used as a wall shelf or as a bedside table with concealed storage.</p>
                    <p className={storiesCSS.size_right}>+ 6 color finishes, infinite combinations</p>
                    <a href="#">Shop now</a>
                    <div className={storiesCSS.certificates}>
                        <img src={certificates} alt="certificates-img" />
                    </div>
                </div>
           </div>
           <div className={storiesCSS.stories_item_left}>
                <div>
                    <h2 className={storiesCSS.title_left}>Batea Collection</h2>
                    <p className={storiesCSS.subtitle_left}>Tables with storage & tray tables</p>
                    <p className={storiesCSS.price_left}>From $272</p>
                    <p className={storiesCSS.text_left}>Composed of clean and rounded lines, the Batea Collection includes unique tables with extra functionality like a removable tray, and hidden storage.</p>
                    <p className={storiesCSS.size_left}>+ 3 sizes, + 6 color finishes</p>
                    <a href="#">Shop now</a>
                </div>
                <img src={stories5} alt="stories-img" />
           </div>
        </div>
    )
}

export default Stories