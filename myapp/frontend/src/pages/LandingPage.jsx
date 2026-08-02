import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

export default function LandingPage() {
  return (
    <div className='landingContainer'>
      <nav>  <div className='navHeader'>
        <h2>LIBA calling </h2>
      </div>
      <div className="navlist">
        <p>Join as guest</p>
        <p>Register</p>
        <div role="button"> 
           <p>Login</p>
           </div>

          

      

        
       
      </div>
      </nav>

    <div className="landingmaincontainer">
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




