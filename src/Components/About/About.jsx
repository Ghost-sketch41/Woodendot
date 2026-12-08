import React from 'react'
import aboutCSS from './../About/About.module.css'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

import product1 from './../../assets/products-1.jpg'
import product2 from './../../assets/products-2.jpg'
import product3 from './../../assets/products-3.jpg'

function About () {
    return (
        <div className={`${aboutCSS.about_wrapper} section`} id="about">
            <div className={aboutCSS.about_content}>
                <h2>Our pieces inside your home</h2>
                <p>Get inspired by our products in real-life. Tag us and be featured!</p>
            </div>
            <div className={aboutCSS.about_container}>
                <Swiper
                    slidesPerView={3}
                    spaceBetween={10}
                    speed={1500}
                    loop={true}
                    autoplay={
                        {
                            delay: 800,
                        }
                    }
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 40
                        },
                        768: {
                            slidesPerView: 2
                        },
                        900: {
                            slidesPerView: 3
                        },
                    }}
                    modules={[Autoplay]}
                >
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product1} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>paula.rl</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product2} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>linda.m.karlsen</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product3} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>martagtarrio_</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product2} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>linda.m.karlsen</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product1} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>paula.rl</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className={aboutCSS.about_card}>
                            <img src={product3} alt="product-image" className={aboutCSS.about_img} />
                            <div className={aboutCSS.about_details}>
                                <i class="ri-instagram-line"></i>
                                <p>martagtarrio_</p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            <div className={aboutCSS.about_text}>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={40}
                    speed={1500}
                    loop={true}
                    autoplay={
                        {
                            delay: 800,
                        }
                    }
                    modules={[Autoplay]}
                >
                    <SwiperSlide>
                        <div>
                            <h4>"The team from Woodendot has displayed utmost professionalism from order to deliver and customer support. We placed an order to the UK and would <br /> definitely recommend friends to order from Woodendot!"</h4>
                            <p>R. Aoun, United Kingdom</p>
                        </div>
                    </SwiperSlide>
                    
                    <SwiperSlide>
                        <div>
                            <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum dignissimos ex autem quisquam ad, <br /> asperiores nam, harum quam molestias laboriosam ipsum maiores alias, excepturi rem. Libero et ipsa quos velit?</h4>
                            <p>Lorem ipsum dolor sit.</p>
                        </div>
                    </SwiperSlide>
                    
                    <SwiperSlide>
                        <div>
                            <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet veniam fugiat ut, iusto deserunt architecto dolore maiores, quaerat officiis odio <br /> error quam obcaecati sint rerum libero dolorum, ullam nobis non atque. Nisi esse quis voluptate. Mollitia eaque natus dolores minima!</h4>
                            <p>Lorem ipsum dolor sit amet consectetur.</p>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default About