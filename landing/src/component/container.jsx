import img from "../assets/container.png";
import "./container.css";
import Box from "./boxesPage"

export default function Container() {
  return (
    <div className="hero">
      
      <div className="hero-left">
        <h1>Build better products faster</h1>

        <p className="subtitle">
          The all-in-one platform that helps teams collaborate, design, and ship amazing products.
        </p>

        <div className="btn-group">
          <button className="btn-black">Get started free</button>
          <button className="btn-white">Watch demo</button>
        </div>

        <div className="stats">
          <div>
            <h3>10k+</h3>
            <p>Active users</p>
          </div>

          <div>
            <h3>4.9/5</h3>
            <p>User rating</p>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <img src={img} alt="Office" />
      </div>
    </div>

  );
}
