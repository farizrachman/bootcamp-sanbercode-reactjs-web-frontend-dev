import React from 'react';
import Navbar from '../components/Navbar';
import CardsContainer from '../components/CardsContainer';
import Header from '../components/Header';
// import { Breadcrumb, Layout, Menu } from 'antd';
// const { Content } = Layout;


function Home() {
    return (
        <div>
            <Navbar />
            <Header />
            <div className="site-layout-content">
                <CardsContainer />
            </div>
        </div>

    )
}

export default Home;