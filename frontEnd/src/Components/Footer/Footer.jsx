import "./Footer.css"
import footer_logo from"../Assets/logo_big.png"

import instagram_icon from "../Assets/instagram_icon.png"
import pintrest_icon from "../Assets/pintester_icon.png"
import whatsapp_icon from "../Assets/whatsapp_icon.png"

export default function Footer() {
    const date = new Date().getFullYear()

  return (
   <div className="footer">
    <div className="footer-logo">
        <img src={footer_logo} alt= "Photo of footer_logo" />
        <p>ClearPath</p>

        <ul className="footer-links">
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>About</li>
        </ul>

        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <img src= {instagram_icon} alt="instagram icon" />

            </div>
             <div className="footer-icons-container">
                <img src= {pintrest_icon} alt="pintrest icon" />
                
            </div>
             <div className="footer-icons-container">
                <img src= {whatsapp_icon} alt="whatsapp icon" />
                
            </div>
        </div>
        <div className="copyright">
            <hr />
            <p>Copyright @ {date} - All Rights Reserved.</p>
        </div>
    </div>
   </div>
  )
}
