import React from "react";
import "./topbar.css";
import { Link } from "react-router-dom";
function Top() {
  return (
    <div className="top-bar">
      <ul className="flex flex-sb-row gap-20">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about-us">About Us</Link>
        </li>
        <li>
          <Link to="">Contact Us</Link>
        </li>
      </ul>
    </div>
  );
}

export default Top;
