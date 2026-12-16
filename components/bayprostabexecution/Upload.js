"use client";
import React from "react";
import { ItemUploadModal } from "@/components/shared/ItemModals";

const Upload = ({ message }) => (
  <ItemUploadModal storeKey="bayprostabexecution" message={message} />
);
export default Upload;
