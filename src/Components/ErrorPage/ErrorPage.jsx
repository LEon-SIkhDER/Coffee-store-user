import React from 'react';
import Header from '../Header';
import Footer from '../Footer';

const ErrorPage = () => {
    return (
        <div>
            <Header></Header>
            <img className='mx-auto' src="/src/assets/404/404.gif" alt="" />
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;