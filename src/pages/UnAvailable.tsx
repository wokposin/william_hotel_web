
import React from "react";

const TemporarilyUnavailable: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-4">
      {/* Animated warning icon */}
      <div className="mb-6 animate-bounce">
        <svg
          className="w-20 h-20 text-yellow-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>

      {/* Main message */}
      <h1 className="text-4xl font-bold mb-4 text-center">
        Temporarily Not Available
      </h1>
      <p className="text-lg md:text-xl text-center max-w-md">
        Please check back in <span className="font-semibold">2 hours</span> for updates.
      </p>

      {/* Subtle pulse effect for emphasis */}
      <div className="mt-8 animate-pulse">
        <span className="text-yellow-300 text-3xl">⏳</span>
      </div>
    </div>
  );
};

export default TemporarilyUnavailable;
