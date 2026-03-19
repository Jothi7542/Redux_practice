import React from "react";
// import { useSelector, useDispatch } from "react-redux";

function Dash() {
  return (
    <>
      <div
        className="Dash"
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <div className="flex flex-col">
          <label>Select The number of customers</label>
          <select name="Rating" id="Select" className="border border-gray-500 p-3">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label>Select Profile</label>
          <select name="Role" id="Select">
            <option value="user">User</option>
            <option value="Manager">Manager</option>
          </select>
        </div>
      </div>
    </>
  );
}

export default Dash;
