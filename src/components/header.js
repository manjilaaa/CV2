import React from "react";
import "./header.css"; 
const Header = () => {
  return (
    <div className="header">
          <h1 style={{fontSize: '28px', fontWeight: '100'}}>Manjila Thapa</h1>
      <div className="top">
        <div className="contactInfo">
        <p className="icon"><i className="fas fa-map-marker-alt mr-2"></i> Lokanthali, Bhaktapur, Nepal.</p>
        <p className="icon"><i className="fas fa-phone-alt mr-2"></i> +977-9824084878</p>
        <p className="icon"><i className="fas fa-envelope mr-2"></i>
          <a href="mailto:tmanjila9@gmail.com" className="text-blue-700 hover:underline">tmanjila9@gmail.com</a>
        </p>
        <p className="icon"><i className="fab fa-github mr-2"></i>
          <a href="https://github.com/manjilaaa" className="text-blue-700 hover:underline">https://github.com/manjilaaa</a>
        </p>
        <p className="icon"><i className="fab fa-linkedin mr-2"></i>
          <a href="https://www.linkedin.com/in/manjila-thapa-4360142a8/" className="text-blue-700 hover:underline">https://www.linkedin.com/in/manjila-thapa-4360142a8/</a>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Header;
