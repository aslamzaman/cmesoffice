"use client";
import React from "react";
import { ItemAddModal } from "@/components/shared/ItemModals";

const Add = ({ message }) => (
  <ItemAddModal storeKey="bayprostabexecution" message={message} />
);
export default Add;
