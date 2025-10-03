import React from 'react';
import Header from './Header/Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from './Footer/Footer';
import SideBar from './SideBar/SideBar';
import './Root.css'

const Roots = () => {
    const navigation = useNavigation();
    const isNavigation = Boolean(navigation.location)
    return (
        <div>
            <Header></Header>
            <div className='root-main'>        
                <SideBar></SideBar>
                {isNavigation && <p>Loading...</p>}
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Roots;