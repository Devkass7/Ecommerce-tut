import React from 'react'

export const LogInSingUp = () => {
  return (
    <div className="loginsignup-container">
     <h1>Sign Up</h1>
     <div className="loginsignup-fields">
      <input type="text" placeholder="Your Name" />
      <input type="email" placeholder="Your Email" />
      <input type="password" placeholder="Your Password" />
      <button>Continue</button>
     </div>
    </div>
  )
}
