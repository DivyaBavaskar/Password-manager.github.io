import React from "react";

function footer() {
  return (
    <div className="bg-slate-800 text-white flex flex-col justify-center items-center  w-full">

        <div className="logo font-bold text-white text-2xl ">
          <span className="text-green-600"> &lt;</span>
          Pass
          <span className="text-green-600">OP/&gt;</span>
        </div>
      <div className="flex">
        Created with <img className="w-5 m-1 "  src="icons/heart.svg" alt="" /> by Gyaan Shala.
      </div>
    </div>
  );
}

export default footer;
