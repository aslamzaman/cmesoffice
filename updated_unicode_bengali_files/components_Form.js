import React from "react";

export const BtnEn = ({ Title, Click, Class }) => {
  return (
    <button
      type="button"
      onClick={Click}
      className={`font-bengali text-center mt-3 mx-0.5 px-4 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 ${Class} cursor-pointer`}
    >
      {Title}
    </button>
  );
};

export const BtnSubmit = ({ Title, Class }) => {
  return (
    <button
      type="submit"
      className={`font-bengali text-center mt-3 mx-0.5 px-4 py-2 font-semibold rounded-md focus:ring-1 ring-blue-200 ring-offset-2 duration-300 ${Class} cursor-pointer`}
    >
      {Title}
    </button>
  );
};

export const TextEn = ({ Title, Id, Change, Value, Chr, Required = true }) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <input
        onChange={Change}
        value={Value}
        type="text"
        id={Id}
        name={Id}
        lang="bn"
        required={Required}
        maxLength={Chr}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      />
    </div>
  );
};

export const TextUn = ({ Title, Id, Change, Value, Chr, Required = true }) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <input
        onChange={Change}
        value={Value}
        type="text"
        id={Id}
        name={Id}
        lang="bn"
        required={Required}
        maxLength={Chr}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      />
    </div>
  );
};

export const TextDt = ({ Title, Id, Change, Value, Required = true }) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <input
        onChange={Change}
        value={Value}
        type="date"
        id={Id}
        name={Id}
        required={Required}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      />
    </div>
  );
};

export const TextNum = ({ Title, Id, Change, Value, Required = true }) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <input
        onChange={Change}
        value={Value}
        type="text"
        inputMode="decimal"
        id={Id}
        name={Id}
        lang="bn"
        required={Required}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      />
    </div>
  );
};

export const DropdownEn = ({
  children,
  Title,
  Id,
  Change,
  Value,
  Required = true,
}) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <select
        onChange={Change}
        value={Value}
        id={Id}
        name={Id}
        lang="bn"
        required={Required}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 bg-white ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      >
        <option value="">---</option>
        {children}
      </select>
    </div>
  );
};

export const TextareaUn = ({ Title, Id, Rows, Change, Value }) => {
  return (
    <div className="w-full flex flex-col items-start font-bengali">
      <label className="text-xs font-semibold mb-1 opacity-60" htmlFor={Id}>
        {Title}
      </label>
      <textarea
        rows={Rows}
        onChange={Change}
        value={Value}
        id={Id}
        name={Id}
        lang="bn"
        maxLength={400}
        className="w-full px-4 py-1.5 font-bengali text-gray-700 ring-1 focus:ring-4 ring-blue-300 outline-none rounded duration-300"
      />
    </div>
  );
};
