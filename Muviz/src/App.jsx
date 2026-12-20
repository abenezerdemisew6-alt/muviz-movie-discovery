import React from 'react'

import Head from './components/header.jsx'
import Main from './components/main.jsx'
import Footer from './components/footer.jsx'

import './App.css';

export default function App(){
  return(
    <div id='container'>
      <Head />
      <Main/>
      <Footer/>
    </div>
  )
}