import React from 'react'

function ProfileCard({ persons }) {
  return (
    <div className="divv">
      {persons.map((person, index) => (
        <div key={index} className="div1">
          <img src={person.image} alt={person.name} className="imgg" />
          <h2 className="name">{person.name}</h2>
          <p className="des">{person.des}</p>       
        </div>
      ))}
    </div>
  );
}

export default ProfileCard;