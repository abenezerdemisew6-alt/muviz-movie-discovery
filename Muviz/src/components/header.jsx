import React from 'react'
import "./header.css"

export default function Head(){
    return(
        <div id="header">
            <div id="logo_menu">
                <span>LOGO</span>
                <span>Menu</span>
            </div>
            <form id="input_form">
                <input type="text" placeholder="search"/>
                <button type="submit">Search</button>
            </form>
        </div> 
    )
}