"use client";
import React, { useEffect, useState } from "react";
import {
  BtnSubmit,
  DropdownEn,
  TextareaUn,
  TextDt,
  TextNum,
  TextUn,
} from "@/components/Form";
import Add from "@/components/bayprostabexecution/Add";
import Edit from "@/components/bayprostabexecution/Edit";
import Delete from "@/components/bayprostabexecution/Delete";
import Plus from "@/components/bayprostabexecution/Plus";
import Download from "@/components/bayprostabexecution/Download";
import Upload from "@/components/bayprostabexecution/Upload";
import Print from "@/components/bayprostabexecution/Print";
import { Clear } from "@/components/Icons";
import Loading from "@/components/Loading";
import { getIndexedDbData } from "@/helpers/bayprostabexecutionHelpers";
import { deleteKeyFromIndexedDB } from "@/lib/DatabaseIndexedDB";
import { formatedDate, numberWithComma } from "@/lib/utils";

const BayprostabExecution = () => {
  const [staffData, setStaffData] = useState([]);
  const [projectData, setProjectData] = useState([]);
  const [bayprostabexecutions, setBayprostabexecutions] = useState([]);

  const [msg, setMsg] = useState("Data ready");
  const [waitMsg, setWaitMsg] = useState("");
  const [waitPage, setWaitPage] = useState(false);
  const [showPrint, setShowPrint] = useState(false);

  const [budgetHead, setBudgetHead] = useState("Utilities");
  const [staff, setStaff] = useState("");
  const [project, setProject] = useState("");
  const [dt1, setDt1] = useState("");
  const [dt2, setDt2] = useState("");
  const [advance, setAdvance] = useState("3000");
  const [note, setNote] = useState("");
  const [total, setTotal] = useState(0);
  const [printData, setPrintData] = useState(null);

  useEffect(() => {
    setDt2(formatedDate(new Date()));
  }, []);

  useEffect(() => {
    const getData = async () => {
      setWaitMsg("Please wait...");
      try {
        const res = await getIndexedDbData();
        setStaffData(res.staffData || []);
        setProjectData(res.projectWithGO || []);
        setBayprostabexecutions(res.data || []);
        setTotal(res.gt || 0);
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

  const createHandler = (e) => {
    e.preventDefault();
    if (bayprostabexecutions.length < 1) {
      setWaitMsg("কোনো আইটেম পাওয়া যায়নি!");
      return;
    }

    setWaitPage(true);
    const data = {
      budgetHead,
      staff,
      project,
      dt1,
      dt2: dt2 || formatedDate(new Date()),
      advance,
      note,
      total,
    };
    setPrintData(data);
    setWaitPage(false);
    setShowPrint(true);
  };

  const clearAllHandler = async () => {
    if (confirm("সতর্কতা! সব তথ্য মুছে ফেলা হবে।")) {
      try {
        const resMsg = await deleteKeyFromIndexedDB("bayprostabexecution");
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
          Bayprostab Execution
        </h1>
        <p className="w-full text-center text-blue-500 text-sm">&nbsp;{waitMsg}&nbsp;</p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-y-4 lg:gap-x-4">
        <div className="w-full border-2 border-gray-200 p-4 shadow-md rounded-md bg-white">
          <form onSubmit={createHandler}>
            <div className="grid grid-cols-1 gap-2 my-2">
              <TextUn
                Title="Budget Head"
                Id="budgetHead"
                Change={(e) => setBudgetHead(e.target.value)}
                Value={budgetHead}
                Chr={150}
                Required={false}
              />

              <DropdownEn
                Title="Staff Name *"
                Id="staff"
                Change={(e) => setStaff(e.target.value)}
                Value={staff}
              >
                {staffData.map((s) => (
                  <option value={s.nameBn} key={s.id}>
                    {s.nameBn}
                  </option>
                ))}
              </DropdownEn>

              <DropdownEn
                Title="Project *"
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
                Title="Advance Date"
                Id="dt1"
                Change={(e) => setDt1(e.target.value)}
                Value={dt1}
                Required={false}
              />

              <TextDt
                Title="Execution Date *"
                Id="dt2"
                Change={(e) => setDt2(e.target.value)}
                Value={dt2}
              />

              <TextNum
                Title="Advance Taka *"
                Id="advance"
                Change={(e) => setAdvance(e.target.value)}
                Value={advance}
              />

              <TextareaUn
                Title="Note"
                Id="note"
                Rows="2"
                Change={(e) => setNote(e.target.value)}
                Value={note}
              />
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
          <div className="overflow-auto">
            <p className="w-full text-sm text-pink-600">&nbsp;{msg}&nbsp;</p>

            <div className="w-auto flex items-center justify-end space-x-1 mb-2">
              <Clear Click={clearAllHandler} Size="w-7 h-7" />
              <Plus message={messageHandler} data={bayprostabexecutions} />
              <Download message={messageHandler} />
              <Upload message={messageHandler} />
            </div>

            <table className="w-full border border-gray-200">
              <thead>
                <tr className="w-full bg-gray-200">
                  <th className="text-center border-b border-gray-200 px-4 py-2">SL</th>
                  <th className="text-start border-b border-gray-200 px-4 py-2">Item</th>
                  <th className="text-center border-b border-gray-200 px-4 py-2">Nos</th>
                  <th className="text-center border-b border-gray-200 px-4 py-2">Taka</th>
                  <th className="w-[100px] font-normal">
                    <div className="w-full flex justify-end mt-1 pr-[3px] lg:pr-2">
                      <Add message={messageHandler} />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {bayprostabexecutions.length
                  ? bayprostabexecutions.map((row, i) => (
                      <tr
                        className="border-b border-gray-200 hover:bg-gray-100"
                        key={row.id}
                      >
                        <td className="text-center py-2 px-4">{i + 1}</td>
                        <td className="text-start py-2 px-4">{row.item}</td>
                        <td className="text-center py-2 px-4">{row.nos}</td>
                        <td
                          title={row.subtotal}
                          className="text-center py-2 px-4"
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
                  <td className="text-center py-2 px-4 font-bold">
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
        items={bayprostabexecutions}
      />
    </>
  );
};

export default BayprostabExecution;
