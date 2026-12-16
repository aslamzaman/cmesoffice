"use client";

import React, { useState } from "react";
import { BtnEn, BtnSubmit, TextEn, TextNum, TextUn } from "@/components/Form";
import { Close } from "@/components/Icons";
import {
  addDataToIndexedDB,
  deleteDataFromIndexedDB,
  getDataFromIndexedDB,
  setDataToIndexedDB,
  updateDataToIndexedDB,
} from "@/lib/DatabaseIndexedDB";
import { toEnglishDigits } from "@/lib/utils";

const notify = (messageFn, text) => {
  if (typeof messageFn === "function") {
    messageFn(text);
  }
};

/**
 * বাংলা/ইংরেজি অঙ্ক ও Google Input Tools-এর '।' (দাঁড়ি) কে
 * পরিচ্ছন্ন ASCII দশমিক স্ট্রিংয়ে (যেমন: "12.50") রূপান্তর করে।
 */
const normalizeDecimalInput = (rawValue) => {
  if (rawValue === null || rawValue === undefined) return "";

  let cleaned = toEnglishDigits(String(rawValue))
    .replace(/।/g, ".") // বাংলা দাঁড়ি (।) -> দশমিক (.)
    .replace(/[^0-9.]/g, ""); // শুধু 0-9 এবং . রাখুন

  const firstDotIndex = cleaned.indexOf(".");
  if (firstDotIndex !== -1) {
    cleaned =
      cleaned.slice(0, firstDotIndex + 1) +
      cleaned.slice(firstDotIndex + 1).replace(/\./g, "");
  }

  return cleaned;
};

const isValidDecimal = (val) => {
  if (!val || val === ".") return false;
  return /^\d+(\.\d+)?$/.test(val);
};

/**
 * একাধিক টাকার এক্সপ্রেশন (যেমন: "১২.২০+৫০০+৬০০.৩৪" বা "12।20+500") নরমালাইজ করে।
 */
const normalizeTakaExpression = (rawValue) => {
  if (rawValue === null || rawValue === undefined) return "";

  return toEnglishDigits(String(rawValue))
    .replace(/।/g, ".") // Google Input Tools-এর '।' -> '.'
    .replace(/\s+/g, "") // অপ্রয়োজনীয় স্পেস বাদ
    .replace(/[^0-9.+]/g, ""); // শুধু সংখ্যা, দশমিক ও '+' রাখা
};

/**
 * এক্সপ্রেশনের প্রতিটি '+' অংশ বৈধ দশমিক সংখ্যা কি না যাচাই করে।
 */
const isValidTakaExpression = (expr) => {
  if (!expr) return false;
  const parts = expr.split("+");
  return parts.every((part) => /^\d+(\.\d+)?$/.test(part));
};

/**
 * বৈধ টাকার এক্সপ্রেশনের যোগফল নির্ণয় করে।
 */
const calculateTakaTotal = (expr) => {
  const normalized = normalizeTakaExpression(expr);
  if (!isValidTakaExpression(normalized)) return null;

  const sum = normalized
    .split("+")
    .reduce((acc, part) => acc + parseFloat(part), 0);

  return Math.round(sum * 100) / 100;
};

export const ItemAddModal = ({ storeKey, message }) => {
  const [item, setItem] = useState("");
  const [nos, setNos] = useState("");
  const [taka, setTaka] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");

  const showAddForm = () => {
    setItem("");
    setNos("");
    setTaka("");
    setMsg("");
    setShow(true);
  };

  const saveHandler = async (e) => {
    e.preventDefault();

    const trimmedItem = item.trim();
    const cleanNos = normalizeDecimalInput(nos);
    const cleanTakaExpr = normalizeTakaExpression(taka);
    const totalTaka = calculateTakaTotal(cleanTakaExpr);

    if (!trimmedItem) {
      setMsg(" *আইটেমের নাম দিন!");
      return;
    }

    if (!isValidDecimal(cleanNos) || totalTaka === null) {
      setMsg(" *সঠিক সংখ্যা বা যোগ (যেমন: ১২.২০+৫০০) দিন!");
      return;
    }

    try {
      const newObject = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        item: trimmedItem,
        nos: cleanNos,
        taka: String(totalTaka),
        takaExpr: cleanTakaExpr,
      };
      const resMsg = await addDataToIndexedDB(storeKey, newObject);
      notify(message, resMsg);
      setMsg("");
      setShow(false);
    } catch (error) {
      console.error(`Error saving ${storeKey} item:`, error);
      notify(message, "তথ্য সংরক্ষণ করতে সমস্যা হয়েছে।");
    }
  };

  return (
    <>
      {show && (
        <div className="fixed inset-0 px-2 py-16 bg-black bg-opacity-30 backdrop-blur-sm z-40 overflow-auto">
          <div className="w-full md:w-[500px] lg:w-[700px] mx-auto mb-10 bg-white border-2 border-gray-300 rounded-md shadow-md duration-300">
            <div className="px-6 py-2 flex justify-between items-center border-b border-gray-300">
              <h1 className="text-xl font-bold text-blue-600">নতুন তথ্য যোগ করুন</h1>
              <Close Click={() => setShow(false)} Size="w-8 h-8" />
            </div>
            <div className="px-6 pb-6 text-black">
              <form onSubmit={saveHandler}>
                <div className="grid grid-cols-1 gap-4 my-4">
                  <TextUn
                    Title="Item (ইউনিকোড বাংলা)"
                    Id="item"
                    Change={(e) => setItem(e.target.value)}
                    Value={item}
                    Chr={150}
                  />
                  <TextEn
                    Title="Nos (সংখ্যা)"
                    Id="nos"
                    Change={(e) => setNos(normalizeDecimalInput(e.target.value))}
                    Value={nos}
                  />
                  <TextEn
                    Title={`Taka (টাকা - যেমন: ১২.২০+৫০০) ${msg}`}
                    Id="taka"
                    Change={(e) => setTaka(normalizeTakaExpression(e.target.value))}
                    Value={taka}
                    Chr={150}
                  />
                </div>
                <div className="w-full flex justify-start">
                  <BtnEn
                    Title="Close"
                    Click={() => setShow(false)}
                    Class="bg-pink-600 hover:bg-pink-800 text-white"
                  />
                  <BtnSubmit
                    Title="Save"
                    Class="bg-blue-600 hover:bg-blue-800 text-white"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={showAddForm}
        className="px-1 py-1 bg-blue-500 hover:bg-blue-700 rounded-md transition duration-300"
        title="Add New"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="3"
          stroke="currentColor"
          className="w-7 h-7 stroke-white hover:stroke-gray-100"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
      </button>
    </>
  );
};

export const ItemEditModal = ({ storeKey, message, id, data }) => {
  const [item, setItem] = useState("");
  const [nos, setNos] = useState("");
  const [taka, setTaka] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");

  const showEditForm = () => {
    notify(message, "তথ্য সম্পাদনার জন্য প্রস্তুত");
    setItem(data?.item ?? "");
    setNos(normalizeDecimalInput(data?.nos ?? ""));
    setTaka(normalizeTakaExpression(data?.takaExpr ?? data?.taka ?? ""));
    setMsg("");
    setShow(true);
  };

  const updateHandler = async (e) => {
    e.preventDefault();

    const trimmedItem = item.trim();
    const cleanNos = normalizeDecimalInput(nos);
    const cleanTakaExpr = normalizeTakaExpression(taka);
    const totalTaka = calculateTakaTotal(cleanTakaExpr);

    if (!trimmedItem) {
      setMsg(" *আইটেমের নাম দিন!");
      return;
    }

    if (!isValidDecimal(cleanNos) || totalTaka === null) {
      setMsg(" *সঠিক সংখ্যা বা যোগ (যেমন: ১২.২০+৫০০) দিন!");
      return;
    }

    try {
      const updatedObject = {
        id,
        item: trimmedItem,
        nos: cleanNos,
        taka: String(totalTaka),
        takaExpr: cleanTakaExpr,
      };
      const resMsg = await updateDataToIndexedDB(storeKey, id, updatedObject);
      notify(message, resMsg);
      setShow(false);
    } catch (error) {
      console.error(`Error updating ${storeKey} item:`, error);
      notify(message, "তথ্য হালনাগাদ করতে সমস্যা হয়েছে।");
      setShow(false);
    }
  };

  return (
    <>
      {show && (
        <div className="fixed inset-0 px-2 py-16 bg-black bg-opacity-30 backdrop-blur-sm z-40 overflow-auto">
          <div className="w-11/12 md:w-1/2 mx-auto mb-10 bg-white border-2 border-gray-300 rounded-md shadow-md duration-300">
            <div className="px-6 py-2 flex justify-between items-center border-b border-gray-300">
              <h1 className="text-xl font-bold text-blue-600">তথ্য সম্পাদনা করুন</h1>
              <Close Click={() => setShow(false)} Size="w-8 h-8" />
            </div>
            <div className="px-6 pb-6 text-black">
              <form onSubmit={updateHandler}>
                <div className="grid grid-cols-1 gap-4 my-4">
                  <TextUn
                    Title="Item (ইউনিকোড বাংলা)"
                    Id="edit-item"
                    Change={(e) => setItem(e.target.value)}
                    Value={item}
                    Chr={150}
                  />
                  <TextNum
                    Title="Nos (সংখ্যা)"
                    Id="edit-nos"
                    Change={(e) => setNos(normalizeDecimalInput(e.target.value))}
                    Value={nos}
                  />
                  <TextEn
                    Title={`Taka (টাকা - যেমন: ১২.২০+৫০০) ${msg}`}
                    Id="edit-taka"
                    Change={(e) => setTaka(normalizeTakaExpression(e.target.value))}
                    Value={taka}
                    Chr={150}
                  />
                </div>
                <div className="w-full flex justify-start">
                  <BtnEn
                    Title="Close"
                    Click={() => setShow(false)}
                    Class="bg-pink-600 hover:bg-pink-800 text-white"
                  />
                  <BtnSubmit
                    Title="Save"
                    Class="bg-blue-600 hover:bg-blue-800 text-white"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={showEditForm}
        title="Edit"
        className="px-1 py-1 hover:bg-teal-200 rounded-md transition duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5 stroke-black hover:stroke-blue-800 transition duration-300"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
          />
        </svg>
      </button>
    </>
  );
};

export const ItemDeleteModal = ({ storeKey, message, id, data }) => {
  const [item, setItem] = useState("");
  const [show, setShow] = useState(false);

  const showDeleteForm = () => {
    setItem(data?.item ?? "");
    setShow(true);
  };

  const deleteYesClick = async () => {
    try {
      const resMsg = await deleteDataFromIndexedDB(storeKey, id);
      notify(message, resMsg);
    } catch (error) {
      console.error(`Error deleting ${storeKey} item:`, error);
      notify(message, "তথ্য মুছতে সমস্যা হয়েছে।");
    } finally {
      setShow(false);
    }
  };

  return (
    <>
      {show && (
        <div className="fixed inset-0 px-2 py-16 bg-black bg-opacity-30 backdrop-blur-sm z-40 overflow-auto">
          <div className="w-11/12 md:w-1/2 mx-auto mb-10 bg-white border-2 border-gray-300 rounded-md shadow-md duration-300">
            <div className="px-6 py-2 flex justify-between items-center border-b border-gray-300">
              <h1 className="text-xl font-bold text-blue-600">তথ্য মুছে ফেলুন</h1>
              <Close Click={() => setShow(false)} Size="w-8 h-8" />
            </div>
            <div className="p-4 lg:p-6 flex flex-col space-y-4">
              <div className="w-full">
                <svg
                  height="60"
                  width="60"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mx-auto"
                >
                  <path
                    d="M30 3 L3 57 L57 57 Z"
                    className="fill-none stroke-red-700 stroke-[5px]"
                  />
                  <path
                    d="M30 23 L30 40"
                    className="fill-none stroke-red-700 stroke-[5px]"
                  />
                  <path
                    d="M30 45 L30 50"
                    className="fill-none stroke-red-700 stroke-[5px]"
                  />
                </svg>
                <h2 className="text-sm text-center text-gray-600 mt-4">
                  আপনি কি নিশ্চিতভাবে এই তথ্যটি মুছে ফেলতে চান?
                </h2>
                <p className="text-center text-gray-800 font-bold mt-1">{item}</p>
              </div>
              <div className="w-full flex justify-start">
                <BtnEn
                  Title="Close"
                  Click={() => setShow(false)}
                  Class="bg-pink-700 hover:bg-pink-900 text-white mr-1"
                />
                <BtnEn
                  Title="Yes Delete"
                  Click={deleteYesClick}
                  Class="bg-blue-600 hover:bg-blue-800 text-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={showDeleteForm}
        title="Delete"
        className="px-1 py-1 hover:bg-red-200 rounded-md transition duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5 stroke-black hover:stroke-red-700 transition duration-300"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </>
  );
};

export const ItemPlusModal = ({ message, data, onAddVatTax, onAddBkash }) => {
  const [sl, setSl] = useState("");
  const [vatTax, setVatTax] = useState("10.5");
  const [bks, setBks] = useState("18.5");
  const [sendCharge, setSendCharge] = useState("5");
  const [show, setShow] = useState(false);

  const showModal = () => {
    setSl(Array.isArray(data) ? data.map((_, i) => i + 1).join(", ") : "");
    setShow(true);
  };

  const parseSerials = () =>
    toEnglishDigits(String(sl))
      .replace(/।/g, ",")
      .split(",")
      .map((s) => parseInt(s.trim(), 10) - 1)
      .filter((n) => !Number.isNaN(n) && n >= 0);

  const addVatTaxHandler = async () => {
    const cleanVat = normalizeDecimalInput(vatTax);
    if (!isValidDecimal(cleanVat) || !sl.trim()) return;
    const resMsg = await onAddVatTax(data, parseSerials(), parseFloat(cleanVat));
    notify(message, resMsg);
    setShow(false);
  };

  const addBkashChargeHandler = async () => {
    const cleanBks = normalizeDecimalInput(bks);
    const cleanSend = normalizeDecimalInput(sendCharge);
    if (!isValidDecimal(cleanBks) || !isValidDecimal(cleanSend) || !sl.trim()) {
      return;
    }
    const resMsg = await onAddBkash(
      data,
      parseSerials(),
      parseFloat(cleanBks),
      parseFloat(cleanSend)
    );
    notify(message, resMsg);
    setShow(false);
  };

  return (
    <>
      {show && (
        <div className="fixed inset-0 px-2 py-16 bg-black bg-opacity-30 backdrop-blur-sm z-40 overflow-auto">
          <div className="w-full md:w-3/4 mx-auto mb-10 bg-white border-2 border-gray-300 rounded-md shadow-md duration-300">
            <div className="px-6 py-2 flex justify-between items-center border-b border-gray-300">
              <h1 className="text-xl font-bold text-blue-600">অন্যান্য চার্জ যোগ করুন</h1>
              <Close Click={() => setShow(false)} Size="w-9 h-9" />
            </div>

            <div className="p-4 text-black grid grid-cols-1 gap-3 overflow-auto">
              <TextEn
                Title="Serial Numbers (যেমন: 1, 2)"
                Id="sl"
                Change={(e) => setSl(e.target.value)}
                Value={sl}
                Chr={150}
              />

              <div className="w-full flex flex-wrap items-center gap-4">
                <div className="w-[195px]">
                  <TextNum
                    Title="Vat & Tax (%)"
                    Id="vatTax"
                    Change={(e) => setVatTax(normalizeDecimalInput(e.target.value))}
                    Value={vatTax}
                  />
                </div>
                <button
                  type="button"
                  onClick={addVatTaxHandler}
                  className="w-[110px] text-center px-2 py-1.5 mt-5 bg-blue-700 hover:bg-blue-900 text-white font-semibold rounded-md cursor-pointer"
                >
                  Vat & Tax
                </button>
              </div>

              <div className="w-full flex flex-wrap items-center gap-4">
                <div className="w-[195px]">
                  <TextNum
                    Title="Charge (per 1000)"
                    Id="bks"
                    Change={(e) => setBks(normalizeDecimalInput(e.target.value))}
                    Value={bks}
                  />
                </div>
                <div className="w-[195px]">
                  <TextNum
                    Title="Send Charge"
                    Id="sendCharge"
                    Change={(e) =>
                      setSendCharge(normalizeDecimalInput(e.target.value))
                    }
                    Value={sendCharge}
                  />
                </div>
                <button
                  type="button"
                  onClick={addBkashChargeHandler}
                  className="w-[110px] text-center px-2 py-1.5 mt-5 bg-green-700 hover:bg-green-900 text-white font-semibold rounded-md cursor-pointer"
                >
                  Bkash
                </button>
              </div>
            </div>

            <div className="px-6 py-4 flex justify-end items-center border-t border-gray-300">
              <BtnEn
                Title="Close"
                Click={() => {
                  setShow(false);
                  notify(message, "Data ready");
                }}
                Class="bg-red-600 hover:bg-red-800 text-white"
              />
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        title="Add Others"
        onClick={showModal}
        className="w-7 h-7 rounded-full hover:bg-gray-200 mr-0.5 flex justify-center items-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 16 16"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M1 11 L9 11 M5 7 L5 15 M7 5 L15 5 M11 1 L11 9"
          />
        </svg>
      </button>
    </>
  );
};

export const ItemDownloadButton = ({ storeKey, message }) => {
  const downloadHandler = async () => {
    const data = await getDataFromIndexedDB(storeKey);
    if (data && data.length > 0) {
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${new Date().toISOString()}-backup-${storeKey}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      notify(message, "তথ্য সফলভাবে ডাউনলোড করা হয়েছে।");
    } else {
      notify(message, "ডাউনলোড করার মতো কোনো তথ্য নেই।");
    }
  };

  return (
    <button
      type="button"
      title="Download"
      onClick={downloadHandler}
      className="w-7 h-7 rounded-full hover:bg-gray-200 mr-0.5 flex justify-center items-center"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
    </button>
  );
};

export const ItemUploadModal = ({ storeKey, message }) => {
  const [file, setFile] = useState(null);
  const [show, setShow] = useState(false);

  const uploadHandler = () => {
    if (!file) {
      notify(message, "অনুগ্রহ করে একটি JSON ফাইল নির্বাচন করুন।");
      setShow(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const jsonData = JSON.parse(reader.result);
        if (!Array.isArray(jsonData)) {
          notify(message, "ফাইলের ফরম্যাট সঠিক নয়।");
          setShow(false);
          return;
        }
        const resMsg = await setDataToIndexedDB(storeKey, jsonData);
        notify(message, resMsg);
      } catch (error) {
        console.error("Upload parse error:", error);
        notify(message, "ফাইল পড়া সম্ভব হয়নি।");
      } finally {
        setShow(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      {show && (
        <div className="fixed inset-0 py-16 bg-black bg-opacity-40 backdrop-blur-sm z-40 overflow-auto">
          <div className="w-11/12 md:w-8/12 mx-auto mb-10 bg-white border-2 border-gray-300 rounded-md shadow-md duration-300">
            <div className="px-6 py-2 flex justify-between items-center border-b border-gray-300">
              <h1 className="text-xl font-bold text-blue-600">ফাইল আপলোড করুন</h1>
              <Close
                Click={() => {
                  setShow(false);
                  notify(message, "Data ready");
                }}
                Size="w-9 h-9"
              />
            </div>

            <div className="p-6 text-black">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full px-4 py-1.5 text-gray-600 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
                accept="application/json"
              />
            </div>

            <div className="px-6 py-4 flex justify-end items-center border-t border-gray-300">
              <BtnEn
                Title="Close"
                Click={() => {
                  setShow(false);
                  notify(message, "Data ready");
                }}
                Class="bg-red-600 hover:bg-red-800 text-white mr-1"
              />
              <BtnEn
                Title="Upload"
                Click={uploadHandler}
                Class="bg-blue-600 hover:bg-blue-800 text-white"
              />
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        title="Upload"
        onClick={() => setShow(true)}
        className="w-7 h-7 rounded-full hover:bg-gray-200 mr-0.5 flex justify-center items-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
      </button>
    </>
  );
};