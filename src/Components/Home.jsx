import React from 'react';
import Banner from '../assets/Banner';
import Us from './Us';
import FollowUs from './FollowUs';
import Coffees from './Coffees';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Us></Us>
            <Coffees></Coffees>
            <FollowUs></FollowUs>

        </div>
    );
};

export default Home;