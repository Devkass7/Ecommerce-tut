import "./NewsLetter.css"

export default function NewsLetter() {
  return (
    <div className="newsletter">
        <h1>Get <span>Exclusive</span> Offers on Your Email</h1>
        <p>Subscribe to our newsletter and stay updated</p>
        <div>
            <input type="email" name="email" id="email" placeholder="Your email id" />
            <button>Subscribe</button>
        </div>
    </div>
  )
}
