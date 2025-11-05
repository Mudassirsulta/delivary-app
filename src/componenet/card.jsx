import React from "react";
import Button from "./Button";

const Card = ({ data }) => {
  const { title, imgurl, para, btntext } = data;

  return (
    <div className="w-full sm:w-[270px] bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 mx-auto">
      <div className="p-5 flex flex-col items-start space-y-3 text-left">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>

        <div className="w-full flex justify-center">
          <img
            src={imgurl}
            alt="card"
            className="w-full h-48 object-contain"
          />
        </div>

        <p className="text-gray-600 text-sm leading-relaxed">{para}</p>

        <div className="pt-2">
          <Button title={btntext} />
        </div>
      </div>
    </div>
  );
};

export default Card;
