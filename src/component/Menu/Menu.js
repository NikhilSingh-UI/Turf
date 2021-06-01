import React from 'react'
import { Link } from 'react-router-dom';
import './Menu.scss';

export default function Menu({ menuOpen, setMenuOpen }) {
  return (
    <div className={"menu "+(menuOpen && "active")}>
      <ul>
        <li onClick={()=>setMenuOpen(false)}>
          <Link to="/">Home</Link>
        </li>
        <li onClick={()=>setMenuOpen(false)}>
          <Link to="/services">Services</Link>
        </li>
        <li onClick={()=>setMenuOpen(false)}>
          <Link to="/booking">Booking</Link>
        </li>
        <li onClick={()=>setMenuOpen(false)}>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li onClick={()=>setMenuOpen(false)}>
          <Link to="/contacts">Contact US</Link>
        </li>
      </ul>
    </div>
  );
}
