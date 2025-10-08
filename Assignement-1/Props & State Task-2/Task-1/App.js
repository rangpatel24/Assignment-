import React from "react";
import UserCard from "./UserCard";

function App() {
  return (
    <div>
      <h2>User Details</h2>
      <UserCard name="Rang Patel" age="22" location="Surat" />
      <UserCard name="Neha Sharma" age="25" location="Mumbai" />
    </div>
  );
}

export default App;