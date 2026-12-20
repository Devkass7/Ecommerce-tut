import hand_icon from "../Assets/hand_icon.png"
import "./Hero.css"

export default function Hero() {
  return (
    <div className="hero">
        <div className="hero-left">
            <h2>NEW ARRIVALS ONLY</h2>
            <div>
                <div className="hero-hand-icon">
                    <p>New</p>
                    <img src={hand_icon} alt="hand icon picture" />
                </div>
            </div>
        </div>
        <div className="hero-right"></div>
    </div>
  )
}
