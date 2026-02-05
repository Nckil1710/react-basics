import React from 'react';
import './profile.css';
import pic from './pic.jpg'

const Profile = () => {

  return (
    <div className="profile-card">
      <div className="profile-header">
        <img className="profile-image" src={pic} alt='John Doe' />
        <h2>John Doe</h2>
        <p>Full Stack Developer</p>
      </div>
      <hr/>
      <p className="bio">Passionate about CSS and enthusiatic about learning</p>
      <hr/>
      <div className="skills">
        <span className='skill'>CSS</span>
        <span className='skill'>React</span>
        <span className='skill'>Figma</span>
        <span className='skill'>JavaScript</span>
      </div>
      <hr/>
      <div className="contact-info">
        {/* <table className='table-info'>
            <tr>
                <th>Email:</th><td> John@gmail.com</td>
            </tr>
            
            <tr>
                <th>Location:</th>  <td>New York</td>
                </tr>
            
        </table> */}
          <p><strong>Email:</strong> John@gmail.com</p>
          <p><strong>Location:</strong> New York</p>
      </div>
    </div>
  );
};

export default Profile;
