import React from "react";
import "./UserCard.css"; // optional for styling

function UserCard(props) {
  return (
    <div className="user-card" style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      width: "250px",
      margin: "10px",
      textAlign: "center",
      boxShadow: "0px 2px 6px rgba(0,0,0,0.2)"
    }}>
      <h3>{props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default UserCard;