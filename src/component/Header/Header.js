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
                <div className="hamburger" onClick={onHamburgerClick}>
                    <span/>
                    <span/>
                    <span/>
                </div>
                <Link to="/" className="logo">Turf</Link>
                <div className="item">
                    <span>Home</span>                    
                </div>
                <div className="item">
                    <span>Services</span>
                </div>
                <div className="item">
                    <span>Dashboard</span>
                </div>
                <div className="item">
                    <span>Contacts US</span>
                </div>
               
            </div>
            
        </div>
    )
}  
