"use client";

import React, { useState } from "react";

const BannerSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/banner.jpg')",
      }}
    >
      <div className="max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6">
        <h4 className="text-2xl text-gray-400">
          It is all About Resources and other stuff.
        </h4>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-gray-500 rounded-md p-3 text-white"
        >
          Enquire Now
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center duration-200 justify-center z-50">
          <div className="bg-white w-[400px] rounded-lg p-6 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-3 text-xl cursor-pointer hover:text-red-500"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-center mb-5">
              Enquiry Form
            </h2>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                className="border p-2 rounded"
              />

              <input
                type="email"
                placeholder="Email"
                className="border p-2 rounded"
              />

              <input
                type="tel"
                placeholder="Contact"
                className="border p-2 rounded"
              />

              <input
                type="password"
                placeholder="Password"
                className="border p-2 rounded"
              />

              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default BannerSection;