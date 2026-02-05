import React from 'react';
import './profile.css';
import pic from './pic.jpg'

const Profile2 = () => {
  const profile ={
    name:"John Doe",
    email: 'John.doe@gmail.com',
    role: 'Fullstack Developer',
    skills:['React','CSS','JavaScript','Figma'],
    bio: 'Passionate about CSS and enthusiastic about Learning',
    location: 'New York'
  }
  return (
    <div className="profile-card">
      <div className="profile-header">
        
        <img className="profile-image" src={pic} alt='{profile.name}' />
        <h2>{profile.name}</h2>
        <p>{profile.role}</p>
      </div>
      <hr/>
      <p className="bio">{profile.bio}</p>
      <hr/>
      <div className="skills">
        {
          profile.skills.map((skill) => (
            <span className={`tag tag-${skill}`} key={skill}>{skill}</span>
          ) )
        }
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
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Location:</strong>{profile.location}</p>
      </div>
    </div>
  );
};

export default Profile2;
