import React from 'react';
import './team.css';
import pic from './pic.jpg'
const T = () => {
  return (
    <div className="profile-card">
      <div className="profile-header">
        <img src={pic} alt="Profile" className="profile-image" />
        <div className="profile-details">
          <h2 className="profile-name">John Doe</h2>
          <p className="profile-role">Senior Developer</p>
          <span className="online-status">Online</span>
        </div>
      </div>
      <p className="profile-description">
        Experienced with building scalable web applications in agile teams.
      </p>
      <hr/>
      <div className="profile-item">
          <span><i className="fa-solid fa-briefcase"></i> Engineering</span>
      </div>

      <div className="profile-item">
          <span><i className="fa-solid fa-location-dot"></i> New York, USA</span>
      </div>


      <div className="profile-info">
        <p className="label">Skills</p>
          <div className="skills">
            <span className="skill">React</span>
            <span className="skill">Node.js</span>
            <span className="skill">UI/UX</span>
            <span className="skill">Testing</span>
          </div>
        <div className="profile-item">
          <span className="label">Projects</span>
          <span>24</span>
        </div>
        <div className="profile-item">
          <span className="label">Tasks</span>
          <span>56</span>
        </div>
        <div className="profile-item">
          <span className="label">Rating</span>
          <span>4.8 </span>
        </div>
        
      </div>
      <div className="contact-info">
        <p className="contact-item">
          <i className="fa-solid fa-envelope"></i> alex@email.com
        </p>
        <p className="contact-item">
          <i className="fa-solid fa-phone"></i> +918989855276
        </p>
        <p  className="contact-item">
          <i className="fa-solid fa-calendar-days"></i> Joined March 2019
        </p>
      </div>
    </div>
  );
};

export default T;
