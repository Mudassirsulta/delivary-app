import React from "react";
import Button from "./Button";


const Banner = ({ data, isrotate }) => {
  const { title, desc, buttonText, imgurl, secbuttonText } = data;

  return (
    <div
      className={`banner flex justify-between items-center w-[85%] px-10 py-14 mx-auto 
      ${isrotate ? "md:flex-row-reverse gap-20" : "md:flex-row"} 
      flex-col text-center md:text-left`}
    >
      {/* Text Section */}
      <div className="spaces w-full md:w-[45%] space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{title}</h1>
        <p className="text-gray-600 leading-relaxed text-base md:text-lg">{desc}</p>

        <div
          className={`btnn flex ${
            secbuttonText ? "flex-wrap md:space-x-4 justify-center md:justify-start" : "justify-center md:justify-start"
          } gap-3`}
        >
          {buttonText && <Button title={buttonText} />}
          {secbuttonText && <Button title={secbuttonText} />}
        </div>
      </div>

      {/* Image Section */}
      <div className="img w-full md:w-[50%] flex justify-center mt-10 md:mt-0">
        <img
          src={imgurl}
          alt="banner"
          className={`w-[250px] md:w-[500px] h-auto object-contain ${
            isrotate ? "md:rotate-0" : ""
          }`}
        />
      </div>
    </div>
  );
};

export default Banner;
