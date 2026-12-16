import React from "react";

const Loading = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-70 flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-2">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-blue-700 font-semibold">{message || "অপেক্ষা করুন..."}</p>
      </div>
    </div>
  );
};

export default Loading;
