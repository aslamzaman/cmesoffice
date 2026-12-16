import React from "react";

export const Close = ({ Click, Size }) => {
  return (
    <button
      type="button"
      onClick={() => Click()}
      className={`${Size} p-0.5 bg-gray-50 hover:bg-gray-300 rounded-md`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-full h-full stroke-black"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  );
};

export const Clear = ({ Click, Size }) => {
  return (
    <button
      type="button"
      title="Clear"
      onClick={() => Click()}
      className={`${Size} p-1 bg-white hover:bg-gray-200 rounded-full`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 30 30"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2 2 L28 28 M28 2 L2 28"
        />
        <circle cx="15" cy="15" r="13" />
      </svg>
    </button>
  );
};
