"use client";
import React from "react";
import PrintModalShell from "@/components/shared/PrintModalShell";
import {
  formatedDateDotBn,
  inwordUnicode,
  numberWithCommaBn,
  toEnglishDigits,
} from "@/lib/utils";

const Print = ({ show, onClose, data, items }) => {
  if (!show || !data) return null;

  const total = Number(data.total || 0);
  const advanceNum = Number(toEnglishDigits(data.advance || 0)) || 0;
  const refundNum = advanceNum - total;
  const rowSpanCount = Math.max(items.length, 1) + 1;

  return (
    <PrintModalShell
      show={show}
      onClose={onClose}
      title="ব্যয় প্রস্তাব সম্পাদন - প্রিন্ট প্রিভিউ (PDF)"
      documentTitle={`${new Date().toISOString().slice(0, 10)}-Bayprostab-Execution`}
    >
      <div className="print-page w-full max-w-[210mm] h-[277mm] min-h-[277mm] mx-auto bg-white text-black p-[10mm] shadow-md border border-gray-300 flex flex-col text-[15.17px] leading-relaxed">
        <div className="shrink-0">
          <div className="flex justify-between items-start text-[14px] mb-1">
            <p className="font-bold text-[18.67px]">ব্যয় প্রস্তাব সম্পাদন</p>
            <div className="text-right">
              <p className="font-semibold">প্রজেক্ট: {data.project}</p>
              {data.budgetHead && (
                <p className="text-gray-700">খাত: {data.budgetHead}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 text-[14px] mb-2">
            <div className="col-span-6 space-y-0.5">
              <p>
                <span className="font-semibold">ক্রয় সম্পাদক:</span> {data.staff}
              </p>
              <p>
                <span className="font-semibold">অগ্রিমের পরিমান:</span>{" "}
                {numberWithCommaBn(advanceNum)}/-
              </p>
              <p>
                <span className="font-semibold">সম্পাদিত ব্যয়:</span>{" "}
                {numberWithCommaBn(total)}/-
              </p>
              <p>
                <span className="font-semibold">ফেরত:</span>{" "}
                {numberWithCommaBn(refundNum)}/-
              </p>
            </div>

            <div className="col-span-6 space-y-0.5">
              <p>
                <span className="font-semibold">ক্রয় সহায়তাকারী (যদি থাকে):</span>{" "}
                ......................
              </p>
              <p>
                <span className="font-semibold">অগ্রিম গ্রহনের তারিখ:</span>{" "}
                {data.dt1 ? formatedDateDotBn(data.dt1) : "......................"}
              </p>
            </div>
          </div>

          <p className="text-center text-[14px] font-semibold mb-1">
            (প্রাসঙ্গিক কাগজপত্র সংযোজিত করুন)
          </p>
        </div>

        <div className="flex-1 min-h-0 flex flex-col">
          <table className="w-full h-full border-collapse border border-black text-[14px] table-fixed">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-black px-2 py-1.5 text-center w-[32%]">
                  দ্রব্য/সার্ভিস
                  <br />
                  (স্পেসিফিকেশন)
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[12%]">
                  ইউনিট
                  <br />
                  মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[11%]">
                  ইউনিট
                  <br />
                  সংখ্যা
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[14%]">
                  মোট
                  <br />
                  মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[11%]">
                  প্রস্তাবিত
                  <br />
                  সরবরাহ উৎস
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[20%]">
                  মন্তব্য (প্রাপ্তি, কোয়ালিটি, মূল্যেও ন্যায্যতা) সংস্থাপন ও হিসেব বিভাগ
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id} className="align-top">
                  <td className="border-x border-black px-2 py-1.5">
                    - {item.item}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-right">
                    {item.nosNum > 1
                      ? numberWithCommaBn(item.evalTaka, true)
                      : "-"}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-center">
                    {item.nosNum > 1
                      ? numberWithCommaBn(item.nosNum, true)
                      : "-"}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-right font-medium">
                    {numberWithCommaBn(item.subtotal)}/-
                  </td>
                  {idx === 0 && (
                    <>
                      <td
                        rowSpan={rowSpanCount}
                        className="border border-black px-2 py-2 text-center align-middle"
                      />
                      <td
                        rowSpan={rowSpanCount}
                        className="border border-black px-2 py-2 text-center align-top whitespace-pre-wrap"
                      >
                        {data.note}
                      </td>
                    </>
                  )}
                </tr>
              ))}
              {/* Filler row expands to push মোট and footer to full A4 page height */}
              <tr className="h-full">
                <td className="border-x border-b border-black" />
                <td className="border-x border-b border-black" />
                <td className="border-x border-b border-black" />
                <td className="border-x border-b border-black" />
              </tr>
              <tr className="font-bold">
                <td className="border border-black px-2 py-1.5 text-center">
                  মোট
                </td>
                <td className="border border-black px-2 py-1.5" />
                <td className="border border-black px-2 py-1.5" />
                <td className="border border-black px-2 py-1.5 text-right">
                  {numberWithCommaBn(total)}/-
                </td>
                <td className="border border-black px-2 py-1.5" />
                <td className="border border-black px-2 py-1.5" />
              </tr>
            </tbody>
          </table>
        </div>

        <div className="shrink-0 pt-2">
          <p className="text-[14px]">
            <span className="font-semibold">মোট ব্যয় (কথায়):</span>{" "}
            {inwordUnicode(total)} টাকা মাত্র
          </p>

          <div className="grid grid-cols-12 gap-2 text-[14px] mt-3">
            <div className="col-span-6">
              <span className="font-semibold">অগ্রিম সমন্বয় করণের তারিখ:</span>{" "}
              {formatedDateDotBn(data.dt2)}
            </div>
            <div className="col-span-6">
              <span className="font-semibold">
                ব্যয় প্রস্তাবকারীর মন্তব্য ও স্বাক্ষর:
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 pt-12 text-[14px] font-semibold">
            <div className="text-left">নির্বাহী পরিচালক</div>
            <div className="text-center">
              স্বাক্ষর
              <br />
              হিসাব কর্মকর্তা
            </div>
            <div className="text-right">ক্রয় সম্পাদক</div>
          </div>
        </div>
      </div>
    </PrintModalShell>
  );
};

export default Print;
