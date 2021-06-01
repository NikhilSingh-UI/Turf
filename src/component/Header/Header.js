import React from 'react';
import { Link } from 'react-router-dom';
import './Header.scss';

export default function Header({ menuOpen, setMenuOpen }) {
    const onHamburgerClick = () => {
        setMenuOpen(!menuOpen);
    }
    return (
        <div className={"header " + (menuOpen && "active")}>
            <div className="wrapper">
                <div className="left">
                    <div className="hamburger" onClick={onHamburgerClick}>
                        <span/>
                        <span/>
                        <span/>
                    </div>
                    <Link to="/" className="logo">Turf</Link>
                </div>
                <div className="right">                    
                    <div className="item">
                        <span><Link to="/">Home</Link></span>                    
                    </div>
                    <div className="item">
                        <span><Link to="/services">Services</Link></span>
                    </div>
                    <div className="item">
                        <span><Link to="/booking">Booking</Link></span>
                    </div>
                    <div className="item">
                        <span><Link to="/dashboard">Dashboard</Link></span>
                    </div>
                    <div className="item">
                        <span><Link to="/contacts">Contact US</Link></span>
                    </div>
                </div>
            </div>
            
        </div>
    )
}  
