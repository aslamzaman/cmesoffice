"use client";
import React, { useEffect, useState } from "react";
import {
  BtnSubmit,
  DropdownEn,
  TextareaUn,
  TextDt,
  TextEn,
  TextUn,
} from "@/components/Form";
import Add from "@/components/bayprostab/Add";
import Edit from "@/components/bayprostab/Edit";
import Delete from "@/components/bayprostab/Delete";
import Plus from "@/components/bayprostab/Plus";
import Download from "@/components/bayprostab/Download";
import Upload from "@/components/bayprostab/Upload";
import Print from "@/components/bayprostab/Print";
import { Clear } from "@/components/Icons";
import Loading from "@/components/Loading";
import { bayprostabHelpers } from "@/helpers/bayprostabHelpers";
import { deleteKeyFromIndexedDB } from "@/lib/DatabaseIndexedDB";
import {
  convertDigitToUnicode,
  dateAdd,
  formatedDate,
  numberWithComma,
} from "@/lib/utils";

const Bayprostab = () => {
  const [bayprostabs, setBayprostabs] = useState([]);
  const [waitMsg, setWaitMsg] = useState("");
  const [msg, setMsg] = useState("Data ready");
  const [waitPage, setWaitPage] = useState(false);
  const [showPrint, setShowPrint] = useState(false);

  const [staffData, setStaffData] = useState([]);
  const [projectData, setProjectData] = useState([]);

  const [staff, setStaff] = useState("আসলাম জামান");
  const [project, setProject] = useState("GO");
  const [dt, setDt] = useState("");
  const [dpt, setDpt] = useState("সংস্থাপন");
  const [subject, setSubject] = useState(
    "সার্ভিস সেন্টারের গাড়ির জ্বালানি (অকটেন) ক্রয়"
  );
  const [note, setNote] = useState(
    "গাড়ির জ্বালানি (অকটেন) প্রয়োজন অনুযায়ী বিভিন্ন পাম্প থেকে ক্রয় করা হবে"
  );
  const [total, setTotal] = useState(0);
  const [budgetHead, setBudgetHead] = useState("Utilities");
  const [payType, setPayType] = useState("");
  const [cheque, setCheque] = useState("");
  const [printData, setPrintData] = useState(null);

  useEffect(() => {
    setDt(formatedDate(new Date()));
  }, []);

  useEffect(() => {
    const getData = async () => {
      setWaitMsg("Please wait...");
      try {
        const data = await bayprostabHelpers();
        setStaffData(data.staffData || []);
        setProjectData(data.projectWithGO || []);
        setBayprostabs(data.localDataWithSubTotal || []);
        setTotal(data.gt || 0);
        setWaitMsg("");
      } catch (err) {
        console.error(err);
        setWaitMsg("");
      }
    };
    getData();
  }, [msg]);

  const messageHandler = (data) => {
    setMsg(data);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (bayprostabs.length < 1) {
      setWaitMsg("কোনো আইটেম পাওয়া যায়নি!");
      return;
    }

    setWaitPage(true);
    const selectedDate = dt || formatedDate(new Date());
    const data = {
      name: staff,
      project,
      dt: selectedDate,
      dateStart: selectedDate,
      dateEnd: dateAdd(selectedDate, 15),
      dpt,
      subject,
      note,
      total,
      budgetHead,
      payType,
      cheque,
    };
    setPrintData(data);
    setWaitPage(false);
    setShowPrint(true);
  };

  const clearAllHandler = async () => {
    if (confirm("সতর্কতা! সব তথ্য মুছে ফেলা হবে।")) {
      try {
        const resMsg = await deleteKeyFromIndexedDB("bayprostab");
        setMsg(resMsg);
      } catch (error) {
        console.error(error);
      }
    } else {
      setMsg("বাতিল করা হয়েছে!");
    }
  };

  if (waitPage) {
    return <Loading message="অনুগ্রহ করে অপেক্ষা করুন" />;
  }

  return (
    <>
      <div className="w-full mb-3 mt-6">
        <h1 className="w-full text-xl lg:text-3xl font-bold text-center text-blue-700">
          Bayprostab
        </h1>
        <p className="w-full text-center text-blue-500 text-sm">&nbsp;{waitMsg}&nbsp;</p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-y-4 lg:gap-x-4">
        <div className="w-full border-2 border-gray-200 p-4 shadow-md rounded-md bg-white">
          <form onSubmit={handleCreate}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 my-2">
              <div className="w-full lg:col-span-2">
                <TextEn
                  Title="Budget Head"
                  Id="budgetHead"
                  Change={(e) => setBudgetHead(e.target.value)}
                  Value={budgetHead}
                  Chr={150}
                />
              </div>

              <DropdownEn
                Title="Staff Name"
                Id="staff"
                Change={(e) => setStaff(e.target.value)}
                Value={staff}
              >
                {staffData.map((s) => (
                  <option value={s.nameBn} key={s.id}>
                    {s.nameEn}
                  </option>
                ))}
              </DropdownEn>

              <DropdownEn
                Title="Project"
                Id="project"
                Change={(e) => setProject(e.target.value)}
                Value={project}
              >
                {projectData.map((p) => (
                  <option value={p.name} key={p.id}>
                    {p.name}
                  </option>
                ))}
              </DropdownEn>

              <TextDt
                Title="Date"
                Id="dt"
                Change={(e) => setDt(e.target.value)}
                Value={dt}
              />

              <TextUn
                Title="Department"
                Id="dpt"
                Change={(e) => setDpt(e.target.value)}
                Value={dpt}
                Chr={50}
              />

              <div className="w-full lg:col-span-2">
                <TextUn
                  Title="Subject"
                  Id="subject"
                  Change={(e) => setSubject(e.target.value)}
                  Value={subject}
                  Chr={150}
                />
              </div>

              <DropdownEn
                Title="Payment Type"
                Id="payType"
                Change={(e) => setPayType(e.target.value)}
                Value={payType}
                Required={false}
              >
                <option value="ft">Fund Transfer</option>
                <option value="ace">A/C Pay English</option>
                <option value="acb">A/C Pay Bangla</option>
                <option value="br">Bearer Cheque</option>
              </DropdownEn>

              {payType === "ace" ? (
                <TextEn
                  Title="Name (English)"
                  Id="cheque"
                  Change={(e) => setCheque(e.target.value)}
                  Value={cheque}
                  Chr={100}
                />
              ) : payType === "acb" ? (
                <TextUn
                  Title="Name (বাংলা)"
                  Id="cheque"
                  Change={(e) => setCheque(e.target.value)}
                  Value={cheque}
                  Chr={100}
                />
              ) : null}

              <div className="w-full lg:col-span-2">
                <TextareaUn
                  Title="Notes"
                  Id="note"
                  Rows="2"
                  Change={(e) => setNote(e.target.value)}
                  Value={note}
                />
              </div>
            </div>

            <div className="w-full flex justify-start">
              <BtnSubmit
                Title="Create PDF"
                Class="bg-blue-600 hover:bg-blue-800 text-white"
              />
            </div>
          </form>
        </div>

        <div className="w-full lg:col-span-2 border-2 border-gray-200 p-4 shadow-md rounded-md bg-white">
          <div className="w-full overflow-auto">
            <p className="w-full text-sm text-start text-pink-600">&nbsp;{msg}&nbsp;</p>

            <div className="w-auto flex items-center justify-end space-x-1 mb-2">
              <Clear Click={clearAllHandler} Size="w-7 h-7" />
              <Plus message={messageHandler} data={bayprostabs} />
              <Download message={messageHandler} />
              <Upload message={messageHandler} />
            </div>

            <table className="w-full border border-gray-200">
              <thead>
                <tr className="w-full bg-gray-200">
                  <th className="text-center border-b border-gray-200 px-4 py-2">SL</th>
                  <th className="text-start border-b border-gray-200 px-4 py-2">Item</th>
                  <th className="text-center border-b border-gray-200 px-4 py-2">Nos</th>
                  <th className="text-end border-b border-gray-200 px-4 py-2">Taka</th>
                  <th className="w-[100px] font-normal">
                    <div className="w-full flex justify-end mt-1 pr-[3px] lg:pr-2">
                      <Add message={messageHandler} />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {bayprostabs.length
                  ? bayprostabs.map((row, i) => (
                      <tr
                        className="border-b border-gray-200 hover:bg-gray-100"
                        key={row.id}
                      >
                        <td className="text-center py-2 px-4">
                          {convertDigitToUnicode(i + 1)}.
                        </td>
                        <td className="text-start py-2 px-4">{row.item}</td>
                        <td className="text-center py-2 px-4">{row.nos}</td>
                        <td
                          title={row.subtotal}
                          className="text-end py-2 px-4"
                        >
                          {row.taka}
                        </td>
                        <td className="flex justify-end items-center mt-1">
                          <Edit message={messageHandler} id={row.id} data={row} />
                          <Delete message={messageHandler} id={row.id} data={row} />
                        </td>
                      </tr>
                    ))
                  : null}

                <tr className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="font-bold" />
                  <td className="text-start py-2 px-4 font-bold">মোট</td>
                  <td />
                  <td className="text-end py-2 px-4 font-bold">
                    {numberWithComma(total)}
                  </td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Print
        show={showPrint}
        onClose={() => setShowPrint(false)}
        data={printData}
        items={bayprostabs}
      />
    </>
  );
};

export default Bayprostab;
