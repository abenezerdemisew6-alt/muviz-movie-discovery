import React from 'react'
import "./main.css"

export default function Main(){
    return(
        <div id='content-wrapper'>
            <div className='content'>
                <span class='poster'>
                    <img src='https://image.tmdb.org/t/p/w500/jzPwsojjFStf5lR5Nm07w2hH56G.jpg'/>
                </span>
                <span id='details'>
                    <p>details...</p>
                </span>
            </div>
        </div>
    )
}