"use client";
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";

const PrintModalShell = ({ show, onClose, title, documentTitle, children }) => {
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: documentTitle || "Bayprostab",
  });

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 overflow-auto p-2 sm:p-6">
      <div className="max-w-[900px] mx-auto bg-white rounded-md shadow-2xl border border-gray-300 overflow-hidden">
        <div className="no-print sticky top-0 z-10 bg-gray-100 px-4 py-3 border-b border-gray-300 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-blue-700">{title}</h2>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => handlePrint()}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-800 text-white text-sm font-semibold rounded-md transition cursor-pointer"
            >
              প্রিন্ট / PDF সংরক্ষণ করুন
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 bg-pink-600 hover:bg-pink-800 text-white text-sm font-semibold rounded-md transition cursor-pointer"
            >
              বন্ধ করুন
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-gray-200 overflow-auto">
          <div ref={componentRef} className="space-y-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintModalShell;
