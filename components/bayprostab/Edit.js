"use client";
import React from "react";
import { ItemEditModal } from "@/components/shared/ItemModals";

const Edit = ({ message, id, data }) => (
  <ItemEditModal storeKey="bayprostab" message={message} id={id} data={data} />
);
export default Edit;
