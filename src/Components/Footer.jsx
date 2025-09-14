import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaPhoneAlt, FaTwitter } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { IoMdMail } from 'react-icons/io';
import bgImage from "/src/assets/more/13.jpg"
import bgBImage from "/src/assets/more/24.jpg"
import "./Footer.css"

const Footer = () => {
    return (
        <div>
            <div className='pt-28 pb-9 mt-28' style={{ backgroundImage: `url(${bgImage})` }}>
                <section>
                    <img className='w-16 ' src="/src/assets/more/logo1.png" alt="nai" />


                    <div className='flex gap-40'>
                        <div className='w-1/2'>
                            <h1 className='text-5xl font-[rancho] text-[#331A15] my-5' style={{ textShadow: "0 2px 4px #331A15" }}>Espresso Emporium</h1>
                            <p className='text-xl'>Always ready to be your friend. Come & Contact with us to share your memorable moments, to share with your best companion.</p>
                            <div className='flex gap-5 my-8'>
                                <FaFacebook size={40} />
                                <FaTwitter size={40} />
                                <FaInstagram size={40} />
                                <FaLinkedin size={40} />

                            </div>
                            <h1 className='text-4xl font-[rancho] text-[#331A15] my-5' style={{ textShadow: "0 2px 4px #331A15" }}>Get In Touch</h1>
                            <p className='flex items-center gap-5 mb-4'><FaPhoneAlt /> <span>+8801645567292</span>  </p>
                            <p className='flex items-center gap-5 mb-4'><IoMdMail /> <span> leonsikhder@gmail.com</span></p>
                            <p className='flex items-center gap-5 mb-4'><FaLocationDot /> <span> 72, Wall street, King Road, Dhaka</span></p>
                        </div>


                        <div>
                            <h1 className='text-4xl font-[rancho] text-[#331A15] my-5' style={{ textShadow: "0 2px 4px #331A15" }}>Contact with Us</h1>
                            <input className='focusInput shadow-none  w-full bg-white input border-transparent border-2 h-12' type="text" name="" id="" placeholder='Name' />
                            <input className='focusInput shadow-none  w-full bg-white input border-transparent border-2 my-4 h-12' type="email" name="" id="" placeholder='Email' />
                            <textarea className='focusInput shadow-none  w-full bg-white px-3 textarea border-transparent border-2' rows={5} name="" id="" placeholder='Message'></textarea>

                            <button className='btn font-[rancho] text-2xl font-medium bg-transparent border-[3px] border-[#331A15] rounded-full h-12 mt-5'>Send Message</button>
                        </div>


                    </div>



                </section>

            </div>
            <div className='w-full' style={{ backgroundImage: `url(${bgBImage})` }}>
                <h1 className='font-[rancho] text-white text-center text-xl py-4 font-medium'>Copyright Espresso Emporium ! All Rights Reserved</h1>




            </div>

        </div>
    );
};

export default Footer;