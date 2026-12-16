"use client";

import React, { useEffect, useState } from "react";
import { BtnSubmit, DropdownEn, TextDt } from "@/components/Form";
import Print from "@/components/rent/Print";
import { rentData, monthsData, yearData } from "@/lib/rentData";
import {
  convertDigitToUnicode,
  formatedDate,
  numberWithCommaBn,
} from "@/lib/utils";

const bengaliMonths = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const RentPage = () => {
  const [date, setDate] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [printData, setPrintData] = useState(null);
  const [items, setItems] = useState([]);
  const [documentTitle, setDocumentTitle] = useState("");
  const [showPrint, setShowPrint] = useState(false);

  useEffect(() => {
    const today = new Date();
    setDate(formatedDate(today));
    setMonth(monthsData[today.getMonth()]);
    setYear(String(today.getFullYear()));
  }, []);

  const createPdf = (event) => {
    event.preventDefault();

    const monthIndex = monthsData.indexOf(month);
    const monthLabel = bengaliMonths[monthIndex];
    const bengaliYear = convertDigitToUnicode(year);
    const period = `${monthLabel} ${bengaliYear}`;
    const firstOfMonth = new Date(Number(year), monthIndex, 1);
    const lastOfMonth = new Date(Number(year), monthIndex + 1, 0);
    const formatDate = (value) => formatedDate(value);

    const calculatedItems = [
      {
        id: "house-rent",
        item: `${period} বাড়ি ভাড়া`,
        nos: 2,
        nosNum: 2,
        evalTaka: rentData.houseRent,
        subtotal: rentData.houseRent * 2,
      },
      {
        id: "gas-bill",
        item: "গ্যাস বিল",
        nos: 1,
        nosNum: 1,
        evalTaka: rentData.gasBill,
        subtotal: rentData.gasBill,
      },
      {
        id: "vat",
        item: "ভ্যাট (জেনারেল অপারেশন)",
        nos: 1,
        nosNum: 1,
        evalTaka: rentData.goPart * (rentData.vatPercent / 100),
        subtotal: rentData.goPart * (rentData.vatPercent / 100),
        breakdown: `${numberWithCommaBn(rentData.goPart)} x ${convertDigitToUnicode(rentData.vatPercent)}%`,
      },
      {
        id: "tax",
        item: "ট্যাক্স (জেনারেল অপারেশন)",
        nos: 1,
        nosNum: 1,
        evalTaka: rentData.goPart * (rentData.taxPercent / 100),
        subtotal: rentData.goPart * (rentData.taxPercent / 100),
        breakdown: `${numberWithCommaBn(rentData.goPart)} x ${convertDigitToUnicode(rentData.taxPercent)}%`,
      },
    ].map((item) => ({ ...item, taka: item.evalTaka }));
    const total = calculatedItems.reduce((sum, item) => sum + item.subtotal, 0);

    setItems(calculatedItems);
    setPrintData({
      name: "আসলাম জামান",
      project: "GO",
      dt: date,
      dateStart: formatDate(firstOfMonth),
      dateEnd: formatDate(lastOfMonth),
      dpt: "সংস্থাপন",
      subject: `${period} মাসের বাড়ি ভাড়া, গ্যাস বিল, ভ্যাট ও ট্যাক্স`,
      note: `বাড়ি ভাড়া ও গ্যাস বিলের হিসাব\nভ্যাট: ${convertDigitToUnicode(rentData.vatPercent)}% এবং ট্যাক্স: ${convertDigitToUnicode(rentData.taxPercent)}%`,
      total,
      budgetHead: "Rent",
      payType: "",
      cheque: "",
    });
    setDocumentTitle(
      `${new Date().toISOString().replace(/:/g, "_")}-House Rent`
    );
    setShowPrint(true);
  };

  return (
    <>
      <div className="w-full mb-3 mt-6">
        <h1 className="w-full text-xl lg:text-3xl font-bold text-center text-blue-700">
          House Rent
        </h1>
      </div>

      <div className="max-w-7xl mx-auto border-2 border-gray-200 p-4 shadow-md rounded-md bg-white">
        <form onSubmit={createPdf}>
          <div className="grid grid-cols-1 gap-2 my-2">
            <TextDt
              Title="Date"
              Id="rentDate"
              Change={(event) => setDate(event.target.value)}
              Value={date}
            />
            <DropdownEn
              Title="Select Month"
              Id="rentMonth"
              Change={(event) => setMonth(event.target.value)}
              Value={month}
            >
              {monthsData.map((value, index) => (
                <option value={value} key={value}>
                  {value}
                </option>
              ))}
            </DropdownEn>
            <DropdownEn
              Title="Select Year"
              Id="rentYear"
              Change={(event) => setYear(event.target.value)}
              Value={year}
            >
              {yearData.map((value) => (
                <option value={value} key={value}>
                  {value}
                </option>
              ))}
            </DropdownEn>
          </div>

          <div className="w-full flex justify-start">
            <BtnSubmit
              Title="Create PDF"
              Class="bg-blue-600 hover:bg-blue-800 text-white"
            />
          </div>
        </form>
      </div>

      <Print
        show={showPrint}
        onClose={() => setShowPrint(false)}
        data={printData}
        items={items}
        documentTitle={documentTitle}
        previewTitle="House Rent - Print preview (PDF)"
      />
    </>
  );
};

export default RentPage;
