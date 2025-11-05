import React from "react";

export default function ContactSection() {
  return (
    <section className="bg-white text-gray-800 py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Text Section */}
        <div className="md:w-1/3">
          <h2 className="text-2xl font-semibold mb-4">Contact Us From Here</h2>
          <p className="text-gray-600 leading-relaxed">
            You can contact us from here, you can write to us, 
            call us or visit our service center,
            we will gladly assist you.
          </p>
        </div>

        {/* Middle Info Section */}
        <div className="flex flex-col gap-3 text-sm md:w-1/3">
          <p><span className="font-semibold">Telephone:</span> 123 - 456 - 789</p>
          <p><span className="font-semibold">Email:</span> delivery@email.com</p>
          <p><span className="font-semibold">Location:</span> Planet Earth</p>
        </div>

        {/* Right Button */}
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <button className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold px-6 py-3 rounded-full transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}