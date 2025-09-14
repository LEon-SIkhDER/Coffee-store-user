import React from 'react';
import bgImage from '../assets/more/3.png'

const Banner = () => {
    return (
        <div className='flex justify-end bg-center bg-cover' style={{ backgroundImage: `url(${bgImage})` }}>
            <div className='inline-block py-80 px-80'>
                <h1 className='text-white text-5xl font-[rancho]'>Would you like a Cup of Delicious Coffee?</h1>
                <p className='text-white my-5'>It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion <br /> of every moment!!! Enjoy the beautiful moments and make them memorable.</p>
                <button className='btn bg-[#E3B577] hover:bg-transparent border-transparent font-[rancho] text-xl text-[#242222] hover:text-white hover:shadow-none hover:border hover:border-white font-medium'>Learn More</button>
            </div>
        </div>
    );
};

export default Banner;