import React from "react";
import { useSelector } from "react-redux";

function Content() {
  const { name, phone } = useSelector((state) => state.homeReducer);
  return (
    <div>
      <div className="text-2xl">{name}</div>
      <p>{phone}</p>
    </div>
  );
}

export default Content;
