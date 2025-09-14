import React from 'react';
import bgImage from '../assets/more/15.jpg'

const Header = () => {
    return (
        <div>
            <div className="p-2.5 flex justify-center items-center gap-2.5" style={{ backgroundImage: `url(${bgImage})` }}>
                <img className='w-16' src="/src/assets/more/logo1.png" alt="nai" />
                <h1 className='text-5xl text-white font-[rancho]'>Espresso Emporium</h1>
            </div>

            
        </div>
    );
};

export default Header;