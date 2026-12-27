import "../Pages/css/LoginSignup.css"
export const LogInSingUp = () => {
  return (
    <div className="loginsignup-container">
     
     <div className="loginsignup-fields"><h1>Sign Up</h1>
      <input className="forminput" type="text" placeholder="Your Name" />
      <input  className="forminput" type="email" placeholder="Your Email" />
      <input className="forminput"  type="password" placeholder="Your Password" />
      <button className="login-btn ">Continue</button>
      <div className="signuplogin">
        <p>Already having an Account? <span>Login here</span></p>
      </div>
      <div className="login-agree">
        <input type="checkbox" name='' id ='' />
        <p>By continuening, I agree to the terms of use and privacy policy.</p>
      </div>
     </div>
    </div>
  )
}
