import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

export default function LandingPage() {
  return (
    <div className='landingPageContainer'>
      <nav>  <div className='nav'>
        <h2>LIBA calling </h2>
      </div>
      <div className="navlist">
        <p onClick={() => {window.location.href = '/guest';}}>Join as guest</p>
        <p onClick={() => {window.location.href = '/signup';}}>Register</p>
        <div role="button" onClick={() => {window.location.href = '/auth';}}>
           <p>Login</p>
           </div>

          

      

        
       
      </div>
      </nav>

    <div className="landingMainContainer">
            <div>
              <h1>
                <span style={{ color: "#FF9839" }}>Connect</span> with your Loved Ones.
              </h1>
              <p>
                Cover Distance by LIBA calling app.
              </p>
             
             <div role="button">
              <Link to="/auth">Get Started</Link>
             </div>
            </div>
             <div>
                 <img src="/mobile.png" alt="Mobile App" />
              </div>
           </div>
     
    </div>
     
  )
}




