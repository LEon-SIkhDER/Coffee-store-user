import React, { useEffect } from 'react';
import Header from '../Components/Header';
import { Outlet, useLocation } from 'react-router';
import Footer from '../Components/Footer';

const Root = () => {
    const location = useLocation()
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [location])
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>




        </div>
    );
};

export default Root;