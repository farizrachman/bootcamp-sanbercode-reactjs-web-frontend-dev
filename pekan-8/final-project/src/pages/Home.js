import React from 'react';
import Navbar from '../components/Navbar';
import ProductContainer from '../components/ProductContainer';
import Header from '../components/Header';
import { Breadcrumb, Layout, Menu } from 'antd';
const { Content } = Layout;


function Home() {
    return (
        <div>
            <Navbar />
            <Header />
            <div className="site-layout-content">
                <ProductContainer />
            </div>
        </div>

    )
}

export default Home;