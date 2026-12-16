"use client";
import React from "react";
import { ItemDeleteModal } from "@/components/shared/ItemModals";

const Delete = ({ message, id, data }) => (
  <ItemDeleteModal storeKey="bayprostab" message={message} id={id} data={data} />
);
export default Delete;
