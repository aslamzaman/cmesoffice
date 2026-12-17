"use client";
import React from "react";
import PrintModalShell from "@/components/shared/PrintModalShell";
import {
  convertDigitToUnicode,
  formatedDateDotBn,
  inwordUnicode,
  numberWithCommaBn,
} from "@/lib/utils";

const PaymentNote = ({ payType, cheque }) => {
  if (payType === "ace" || payType === "acb") {
    return (
      <p className="text-center text-[12.92px] leading-snug">
        &ldquo;{cheque}&rdquo;
        <br />
        নামে একাউন্ট পে&apos; চেক হবে
      </p>
    );
  }
  if (payType === "br") {
    return (
      <p className="text-center text-[12.92px] leading-snug">
        &ldquo;ক্রয় সম্পাদকের&rdquo;
        <br />
        নামে বেয়ারার চেক হবে
      </p>
    );
  }
  return null;
};

const bengaliMonths = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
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

const getPeriod = (data) => {
  const fromSubject = data?.subject?.split(" মাসের")[0]?.trim();
  if (fromSubject) return fromSubject;
  const [year, month] = String(data?.dateStart || "").split("-");
  const monthLabel = bengaliMonths[Number(month) - 1];
  if (monthLabel && year) {
    return `${monthLabel} ${convertDigitToUnicode(year)}`;
  }
  return "";
};

const RentTorNote = ({ period }) => (
  <div className="w-full min-w-0 max-w-full text-center break-words [overflow-wrap:anywhere]">
    <p className="text-left">TOR</p>
    <p>
      {period} মাসের বাড়ি ভাড়া ও গ্যাস বিল জেনারেল অপারেশন খাত থেকে পরিশোধ করা
      হবে । পরে তা বিভিন্ন প্রজেক্ট থেকে অনুপাত অনুযায়ী ফেরত হবে ।
    </p>
    <p className="text-left pt-3">বাড়ি ভাড়া :</p>
    <p>
      &lsquo;Professor Dr. M. A. Quasem&rsquo;
      <br />
      নামে ট্যাক্স (১০%) বাদে ৬০৪৮০/-
      <br />
      এবং গ্যাস বিল বাবদ ১,০৮০/-
      <br />
      টাকার ২টি একাউন্টস পে&apos; চেক হবে।
    </p>
  </div>
);

const PageContainer = ({ children }) => (
  <div className="print-page w-full max-w-[210mm] h-[277mm] min-h-[277mm] mx-auto bg-white text-black p-[10mm] shadow-md border border-gray-300 flex flex-col text-[14px] leading-relaxed">
    {children}
  </div>
);

const formatUnitPrice = (val) => {
  const num = Number(val || 0);
  const isWhole = Math.abs(num - Math.round(num)) < 0.001;
  return `${numberWithCommaBn(num, !isWhole)}/-`;
};

const ItemDescription = ({ item, bullet = true }) => (
  <>
    {bullet ? `- ${item.item}` : item.item}
    {item.breakdown && (
      <div className="pl-2 text-[10.77px] leading-snug break-words">
        - {item.breakdown}
      </div>
    )}
  </>
);

const Print = ({
  show,
  onClose,
  data,
  items,
  documentTitle,
  previewTitle,
}) => {
  if (!show || !data) return null;

  const total = Number(data.total || 0);
  const inwordText = `${inwordUnicode(total)} টাকা মাত্র`;
  const rowSpanCount = Math.max(items.length, 1) + 1;
  const period = getPeriod(data);

  return (
    <PrintModalShell
      show={show}
      onClose={onClose}
      title={previewTitle || "ব্যয় প্রস্তাব - প্রিন্ট প্রিভিউ (PDF)"}
      documentTitle={
        documentTitle || `${new Date().toISOString().slice(0, 10)}-Bayprostab`
      }
    >
      {/* Page 1: কেন্দ্রীয় ব্যয় - ব্যয় প্রস্তাব */}
      <PageContainer>
        <div className="shrink-0">
          <div className="relative text-center mb-2">
            <h1 className="text-[21.54px] leading-[1.4] font-bold">সিএমইএস</h1>
            <p className="text-[17.23px] leading-[1.5] font-semibold">কেন্দ্রীয় ব্যয়</p>
            <div className="sm:absolute sm:right-0 sm:top-0 text-right text-[12.92px] leading-[1.3333]">
              {data.payType === "ft" && (
                <p className="font-semibold text-blue-900">
                  ফান্ড ট্রান্সফার (Fund Transfer)
                </p>
              )}
              <p className="font-semibold">প্রজেক্ট: {data.project}</p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 text-[12.92px] leading-[1.3333] mb-1.5">
            <div className="col-span-7 space-y-0.5">
              <p className="font-bold text-[15.08px] leading-[1.4286]">ব্যয় প্রস্তাব</p>
              <p>
                <span className="font-semibold">ব্যয় প্রস্তাবকারীর নাম:</span>{" "}
                {data.name}
              </p>
              <p>
                <span className="font-semibold">খাত:</span> {data.budgetHead}
              </p>
              <p>
                <span className="font-semibold">বিষয়:</span> {data.subject}
              </p>
            </div>
            <div className="col-span-5 space-y-0.5">
              <p>
                <span className="font-semibold">তারিখ:</span>{" "}
                {formatedDateDotBn(data.dt)}
              </p>
              <p>
                <span className="font-semibold">ব্যয়প্রস্তাব নং:</span>{" "}
                ........................
              </p>
              <p className="pt-3">
                <span className="font-semibold">ইতিমধ্যে সম্পাদিত ব্যয়:</span>{" "}
                ................
              </p>
            </div>
          </div>

          <p className="text-[12.92px] leading-[1.3333] mb-1">
            পরিকল্পনা সূত্র (নং সহ): ................................................
          </p>

          <div className="flex justify-between items-center text-[12.92px] leading-[1.3333] font-semibold mb-1">
            <span>প্রাক্কলিত ব্যয়</span>
            <span>(প্রাসঙ্গিক কাগজপত্র সংযোজিত করুন)</span>
            <span className="w-16" />
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col">
          <table className="w-full h-full border-collapse border border-black text-[12.92px] leading-[1.3333] table-fixed">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-black px-2 py-1.5 text-center w-[28%]">
                  দ্রব্য/সার্ভিস
                  <br />
                  (স্পেসিফিকেশন)
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[11%]">
                  ইউনিট
                  <br />
                  মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[10%]">
                  ইউনিট
                  <br />
                  সংখ্যা
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[13%]">
                  মোট
                  <br />
                  মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[11%]">
                  প্রস্তাবিত
                  <br />
                  সরবরাহ উৎস
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[27%] break-words [overflow-wrap:anywhere]">
                  সরবরাহশর্ত/কোটেশন/ন্যায্য-মূল্য নিশ্চিতকরণ সরবরাহ পদ্ধতি
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id} className="align-top">
                  <td className="border-x border-black px-2 py-1.5 break-words">
                    <ItemDescription item={item} />
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-right">
                    {formatUnitPrice(item.evalTaka)}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-center">
                    {convertDigitToUnicode(item.nosNum)}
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
                        className="relative border border-black p-0 align-top"
                      >
                        <div className="absolute inset-0 overflow-hidden p-2 text-center break-words [overflow-wrap:anywhere]">
                          <div className="w-full min-w-0 max-w-full h-full flex flex-col justify-between py-1 break-words [overflow-wrap:anywhere]">
                            <RentTorNote period={period} />
                            <div className="pb-6">
                              <PaymentNote
                                payType={data.payType}
                                cheque={data.cheque}
                              />
                            </div>
                          </div>
                        </div>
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
          <p className="text-[12.92px] leading-[1.3333]">
            <span className="font-semibold">মোট প্রাক্কলিত ব্যয় (কথায়):</span>{" "}
            {inwordText}
          </p>

          <div className="flex justify-end mt-3 text-[12.92px] leading-[1.3333]">
            <div className="w-64 space-y-1">
              <p>মনোনীত ক্রয় সম্পাদকের নাম: ............................</p>
              <p>সহায়তাকারী: ...........................................</p>
              <p>প্রস্তাবকারী: ............................................</p>
            </div>
          </div>

          <div className="grid grid-cols-3 pt-10 text-[12.92px] leading-[1.3333] font-semibold">
            <div className="text-left">চেয়ারম্যান</div>
            <div className="text-center">
              স্বাক্ষর
              <br />
              কমিটি সদস্যগণ/সমন্বয়কারী
            </div>
            <div className="text-right" />
          </div>
        </div>
      </PageContainer>

      {/* Page 2: সম্পূর্ণ কর্ম ব্যয় পরিকল্পনা */}
      <PageContainer>
        <div className="shrink-0">
          <div className="relative text-center mb-2">
            <h1 className="text-[21.54px] leading-[1.4] font-bold">সিএমইএস</h1>
            <p className="text-[17.23px] leading-[1.5] font-semibold">সম্পূর্ণ কর্ম ব্যয় পরিকল্পনা</p>
            <div className="sm:absolute sm:right-0 sm:top-0 text-right text-[12.92px] leading-[1.3333]">
              {data.payType === "ft" && (
                <p className="font-semibold text-blue-900">
                  ফান্ড ট্রান্সফার (Fund Transfer)
                </p>
              )}
              <p className="font-semibold">প্রজেক্ট: {data.project}</p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 text-[12.92px] leading-[1.3333] mb-1.5">
            <div className="col-span-8 space-y-0.5">
              <p>
                <span className="font-semibold">পরিকল্পনাকারী:</span> {data.name}
              </p>
              <p>(কমিটি ও মূখ্য দায়িত্ব প্রাপ্ত কর্মকর্তা)</p>
              <p>
                <span className="font-semibold">খাত:</span> {data.budgetHead}
              </p>
              <p>
                <span className="font-semibold">বিষয়:</span> {data.subject}
              </p>
            </div>
            <div className="col-span-4 space-y-0.5">
              <p>
                <span className="font-semibold">তারিখ:</span>{" "}
                {formatedDateDotBn(data.dt)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 text-[12.92px] leading-[1.3333] mb-1.5">
            <div className="col-span-4">সম্পাদনের কাল:</div>
            <div className="col-span-4">
              তারিখ থেকে: {formatedDateDotBn(data.dateStart)}
            </div>
            <div className="col-span-4 text-right">
              {formatedDateDotBn(data.dateEnd)} তারিখ
            </div>
          </div>

          <p className="text-[12.92px] leading-[1.3333]">আনুমানিক ব্যয় (যথাসম্ভব বিস্তারিত)</p>
          <div className="flex justify-between items-center text-[12.92px] leading-[1.3333] font-semibold mb-1">
            <span>প্রাক্কলিত ব্যয়</span>
            <span>(প্রাসঙ্গিক কাগজপত্র সংযোজিত করুন)</span>
            <span className="w-16" />
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col">
          <table className="w-full h-full border-collapse border border-black text-[12.92px] leading-[1.3333] table-fixed">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-black px-2 py-1.5 text-center w-[34%]">
                  আইটেম
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[12%]">
                  ইউনিট মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[11%]">
                  ইউনিট সংখ্যা
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[15%]">
                  মোট মূল্য
                </th>
                <th className="border border-black px-2 py-1.5 text-center w-[28%]">
                  সম্ভাব্য সরবরাহ উৎস ও মূল্য অনুমানের ভিত্তিতে
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id} className="align-top">
                  <td className="border-x border-black px-2 py-1.5 break-words">
                    <ItemDescription item={item} />
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-right">
                    {formatUnitPrice(item.evalTaka)}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-center">
                    {convertDigitToUnicode(item.nosNum)}
                  </td>
                  <td className="border-x border-black px-2 py-1.5 text-right font-medium">
                    {numberWithCommaBn(item.subtotal)}/-
                  </td>
                  {idx === 0 && (
                                          <td
                        rowSpan={rowSpanCount}
                        className="relative border border-black p-0 align-top"
                      >
                        <div className="absolute inset-0 overflow-hidden p-2 text-center break-words [overflow-wrap:anywhere]">
                          <div className="w-full min-w-0 max-w-full h-full flex flex-col justify-between py-1 break-words [overflow-wrap:anywhere]">
                            <RentTorNote period={period} />
                            <div className="pb-6">
                              <PaymentNote
                                payType={data.payType}
                                cheque={data.cheque}
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                  )}
                </tr>
              ))}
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
              </tr>
            </tbody>
          </table>
        </div>

        <div className="shrink-0 pt-2">
          <div className="grid grid-cols-12 gap-2 text-[12.92px] leading-[1.3333]">
            <div className="col-span-7 space-y-1">
              <p className="font-semibold">
                আনুমানিক মোট প্রাক্কলিত ব্যয় বা মোট মূল্য:
              </p>
              <p>
                <span className="font-semibold">টাকা (কথায়):</span> {inwordText}
              </p>
            </div>
            <div className="col-span-5 space-y-1">
              <p className="font-semibold">হিসাব কর্মকর্তার বাজেট</p>
              <p>মন্তব্য ও স্বাক্ষর</p>
            </div>
          </div>

          <div className="grid grid-cols-3 pt-10 text-[12.92px] leading-[1.3333] font-semibold">
            <div className="text-left">চেয়ারম্যান</div>
            <div className="text-center">
              স্বাক্ষর
              <br />
              কমিটি সদস্যগণ/সমন্বয়কারী
            </div>
            <div className="text-right">মূখ্য পরিকল্পনাকারী</div>
          </div>
        </div>
      </PageContainer>

      {/* Page 3: GO থেকে খরচের চার্ট (only if project === "GO") */}
      {data.project === "GO" && (
        <PageContainer>
          <div className="shrink-0">
            <div className="text-center mb-3">
              <h1 className="text-[19.38px] leading-[1.5556] font-bold">
                সেন্টার ফর ম্যাস এডুকেশন ইন সায়েন্স (সিএমইএস)
              </h1>
              <p className="text-[12.92px] leading-[1.3333]">
                বাড়ি নং ৫/৪, ব্লক- এফ, লালমাটিয়া, ঢাকা ১২০৭
              </p>
              <p className="text-[17.23px] leading-[1.5] font-bold mt-2">GO থেকে খরচের চার্ট</p>
              <p className="text-[12.92px] leading-[1.3333]">তারিখ: {formatedDateDotBn(data.dt)}</p>
            </div>

            <p className="text-[12.92px] leading-[1.3333] mb-2">
              <span className="font-semibold">বিষয়:</span> {data.subject}
            </p>
          </div>

          <div className="flex-1 min-h-0 flex flex-col">
            <table className="w-full h-full border-collapse border border-black text-[12.92px] leading-[1.3333] table-fixed">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-black px-2 py-1.5 text-center w-[8%]">
                    ক্রম.
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[34%]">
                    প্রস্তাবিত খরচের কারণ
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[14%]">
                    টাকার পরিমান
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[16%]">
                    খরচের খাত
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[28%] break-words [overflow-wrap:anywhere]">
                    ব্যয় প্রস্তাবকারী বিভাগ/কর্মকর্তা
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={item.id} className="align-top">
                    <td className="border-x border-black px-2 py-1.5 text-center">
                      {convertDigitToUnicode(idx + 1)}.
                    </td>
                    <td className="border-x border-black px-2 py-1.5 break-words">
                      <ItemDescription item={item} bullet={false} />
                    </td>
                    <td className="border-x border-black px-2 py-1.5 text-right">
                      {numberWithCommaBn(item.subtotal, true)}
                    </td>
                    {idx === 0 && (
                      <>
                        <td
                          rowSpan={rowSpanCount}
                          className="border border-black px-2 py-2 text-center align-top"
                        >
                          {data.budgetHead}
                        </td>
                        <td
                          rowSpan={rowSpanCount}
                          className="relative border border-black p-0 align-top"
                        >
                          <div className="absolute inset-0 overflow-hidden p-2 text-center space-y-4 break-words [overflow-wrap:anywhere]">
                            <p className="font-semibold break-words">{data.dpt}</p>
                            <p className="w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{data.note}</p>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
                <tr className="h-full">
                  <td className="border-x border-b border-black" />
                  <td className="border-x border-b border-black" />
                  <td className="border-x border-b border-black" />
                </tr>
                <tr className="font-bold">
                  <td className="border border-black px-2 py-1.5" colSpan={2}>
                    মোট: {inwordText}
                  </td>
                  <td className="border border-black px-2 py-1.5 text-right">
                    {numberWithCommaBn(total)}/-
                  </td>
                  <td className="border border-black px-2 py-1.5" />
                  <td className="border border-black px-2 py-1.5" />
                </tr>
              </tbody>
            </table>
          </div>

          <div className="shrink-0 pt-4 text-[12.92px] leading-[1.3333]">
            <div className="space-y-2">
              <p className="font-bold">সিএস কমিটির সুপারিশ:</p>
              <p>জনাব মো. ওমর ফারুক হায়দার -----------------------------------------</p>
              <p className="pl-4">
                &ldquo; অপূর্ব রায় -------------------------------------------------------
              </p>
            </div>
            <div className="pt-10 font-semibold">চেয়ারম্যান মহোদয়ের অনুমোদন</div>
          </div>
        </PageContainer>
      )}

      {/* Page 4: বেয়ারার চেকের জন্য আবেদন (only if payType === "br") */}
      {data.payType === "br" && (
        <PageContainer>
          <div className="shrink-0">
            <div className="text-center mb-3">
              <h1 className="text-[19.38px] leading-[1.5556] font-bold">
                সেন্টার ফর ম্যাস এডুকেশন ইন সায়েন্স (সিএমইএস)
              </h1>
              <p className="text-[12.92px] leading-[1.3333]">
                বাড়ি নং ৫/৪, ব্লক- এফ, লালমাটিয়া, ঢাকা-১২০৭
              </p>
              <p className="text-[17.23px] leading-[1.5] font-bold mt-2">বেয়ারার চেকের জন্য আবেদন</p>
              <p className="text-[12.92px] leading-[1.3333] mt-1">প্রজেক্ট: {data.project}</p>
            </div>

            <div className="flex justify-between items-start text-[12.92px] leading-[1.3333] mb-2">
              <div>
                <p>বরাবর</p>
                <p>চেয়ারম্যান</p>
                <p>সিএমইএস</p>
              </div>
              <p>তারিখ: {formatedDateDotBn(data.dt)}</p>
            </div>

            <p className="text-[12.92px] leading-[1.3333] font-bold mb-1.5">
              বিষয়: বেয়ারার চেক অনুমোদনের জন্য আবেদন
            </p>

            <p className="text-[12.92px] mb-2 leading-relaxed">
              মহোদয়,
              <br />
              নির্বাহী পরিচালক কর্তৃক মনোনীত ক্রয় সম্পাদকের নামে একটি বেয়ারার চেক
              ইস্যু করার অনুমোদনের জন্য বিনীত অনুরোধ জানাচ্ছি ({data.subject})।
              উক্ত চেকের কারণসমূহ নিম্নে উল্লেখ করা হলো:
            </p>
          </div>

          <div className="flex-1 min-h-0 flex flex-col">
            <table className="w-full h-full border-collapse border border-black text-[12.92px] leading-[1.3333] table-fixed">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-black px-2 py-1.5 text-center w-[10%]">
                    ক্রম.
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[42%]">
                    বেয়ারার চেকের কারণ
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[20%]">
                    টাকার পরিমাণ
                  </th>
                  <th className="border border-black px-2 py-1.5 text-center w-[28%]">
                    হিসাবের খাত
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={item.id} className="align-top">
                    <td className="border-x border-black px-2 py-1.5 text-center">
                      {convertDigitToUnicode(idx + 1)}.
                    </td>
                    <td className="border-x border-black px-2 py-1.5">
                      {item.item}
                    </td>
                    <td className="border-x border-black px-2 py-1.5 text-right">
                      {numberWithCommaBn(item.subtotal)}/-
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={rowSpanCount}
                        className="relative border border-black p-0 align-top"
                      >
                        <div className="absolute inset-0 overflow-hidden p-2 text-center space-y-3">
                          <p className="font-semibold break-words">{data.budgetHead}</p>
                          <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{data.note}</p>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
                <tr className="h-full">
                  <td className="border-x border-b border-black" />
                  <td className="border-x border-b border-black" />
                  <td className="border-x border-b border-black" />
                </tr>
                <tr className="font-bold">
                  <td className="border border-black px-2 py-1.5" />
                  <td className="border border-black px-2 py-1.5 text-center">
                    মোট
                  </td>
                  <td className="border border-black px-2 py-1.5 text-right">
                    {numberWithCommaBn(total)}/-
                  </td>
                  <td className="border border-black px-2 py-1.5" />
                </tr>
              </tbody>
            </table>
          </div>

          <div className="shrink-0 pt-2">
            <p className="text-[12.92px] leading-[1.3333]">
              <span className="font-semibold">কথায়:</span> {inwordText}
            </p>

            <div className="grid grid-cols-3 pt-10 text-[12.92px] leading-[1.3333] font-semibold items-end">
              <div className="text-left">চেয়ারম্যান</div>
              <div className="text-center">নির্বাহী পরিচালক</div>
              <div className="text-left pl-6 space-y-1 font-normal">
                <p className="font-semibold">আবেদনকারী</p>
                <p>নাম: {data.name}</p>
                <p>স্বাক্ষর:</p>
                <p>তারিখ: {formatedDateDotBn(data.dt)}</p>
              </div>
            </div>
          </div>
        </PageContainer>
      )}
    </PrintModalShell>
  );
};

export default Print;
