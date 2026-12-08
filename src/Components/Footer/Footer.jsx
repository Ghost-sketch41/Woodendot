import React from 'react'
import footerCSS from './../Footer/Footer.module.css'

import brand1 from './../../assets/brands-1.svg'
import brand2 from './../../assets/brands-2.svg'
import brand3 from './../../assets/brands-3.svg'
import payments1 from './../../assets/payments-1.svg'
import payments2 from './../../assets/payments-2.svg'
import payments3 from './../../assets/payments-3.svg'
import payments4 from './../../assets/payments-4.svg'
import payments5 from './../../assets/payments-5.svg'

function Footer () {
    return (
        <div className={`${footerCSS.footer_wrapper} section`}>
            <div className={footerCSS.footer_top}>
                <div>
                    <h2>ABOUT</h2>
                    <p><a href="#">About Us</a></p>
                    <p><a href="#">Design</a></p>
                    <p><a href="#">Sustainability</a></p>
                    <p><a href="#">We plant trees</a></p>
                    <p><a href="#">Our Story</a></p>
                    <p><a href="#">Awards</a></p>
                </div>
                <div>
                    <h2>HELP</h2>
                    <p><a href="#">Holiday Offers FAQ</a></p>
                    <p><a href="#">FAQ</a></p>
                    <p><a href="#">Warranty</a></p>
                    <p><a href="#">Shipments</a></p>
                    <p><a href="#">Returns & Claims</a></p>
                    <p><a href="#">Contact us</a></p>
                </div>
                <div>
                    <h2>MORE</h2>
                    <p><a href="#">Where to find us</a></p>
                    <p><a href="#">Woodendot Family</a></p>
                    <p><a href="#">Press</a></p>
                    <p><a href="#">Affiliates</a></p>
                    <p><a href="#">Video Lifestyle</a></p>
                </div>
                <div>
                    <p className={footerCSS.text}>Don’t miss any news and exclusive offers!</p>
                    <button>Newsletter subscription</button>
                    <div>
                        <img src={brand1} alt="brand-img" />
                        <img src={brand2} alt="brand-img" />
                        <div>
                            <img src={brand3} alt="brand-img" />
                        </div>
                    </div>
                </div>
            </div>
            <div className={footerCSS.footer_bottom}>
                <p className={footerCSS.copy}>© Copyright – WOODENDOT 2021</p>
                <div>
                    <img src={payments1} alt="payment-system" />
                    <img src={payments2} alt="payment-system" />
                    <img src={payments3} alt="payment-system" />
                    <img src={payments4} alt="payment-system" />
                    <img src={payments5} alt="payment-system" />
                </div>
               <div>
                    <a href="#">Terms & Conditions</a>
                    <a href="#">Privacy Policy & Cookies</a>
               </div>
            </div>
        </div>
    )
}

export default Footer