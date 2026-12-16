"use client";
import React from "react";
import { ItemUploadModal } from "@/components/shared/ItemModals";

const Upload = ({ message }) => (
  <ItemUploadModal storeKey="bayprostab" message={message} />
);
export default Upload;
