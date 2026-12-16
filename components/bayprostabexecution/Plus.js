"use client";
import React from "react";
import { ItemPlusModal } from "@/components/shared/ItemModals";
import { addBkash, addVatTax } from "@/helpers/bayprostabexecutionHelpers";

const Plus = ({ message, data }) => (
  <ItemPlusModal
    message={message}
    data={data}
    onAddVatTax={addVatTax}
    onAddBkash={addBkash}
  />
);
export default Plus;
