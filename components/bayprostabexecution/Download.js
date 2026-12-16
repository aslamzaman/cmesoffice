"use client";
import React from "react";
import { ItemDownloadButton } from "@/components/shared/ItemModals";

const Download = ({ message }) => (
  <ItemDownloadButton storeKey="bayprostabexecution" message={message} />
);
export default Download;
