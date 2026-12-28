import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';
import { useState } from 'react';
import './Nav.css';
import CafeLogo from "./assets/Cafe-logo.png"
import CartSign from "./assets/Cart-sign.png"
import OrderCart from "./assets/Order.png"
function Nav(props){
    
    return(
    <div id="nav-bar">
    <div id="left-corner">
        <img src={CafeLogo} />
        <Link to="/order">Menu</Link>
        <Link to="/">Home</Link>
    </div>
    <div id="center">
        <h1>{props.title}</h1>    
    </div> 
    <div id="right-corner">
        {/*<img src={CartSign} />*/}
        
        <img src={OrderCart} onClick={()=>props.setVisible(!props.visible)} style={{ visibility: props.hidden ? "hidden" : "visible" }}/>
        
    </div>
    {/* add the picture of cart for shoing items with popup made with useState*/}
    </div>
    )
}
export default Nav