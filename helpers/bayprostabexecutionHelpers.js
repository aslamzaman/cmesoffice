import {
  addBkashToStore,
  addVatTaxToStore,
  loadStoreWithDropdowns,
} from "@/helpers/commonHelpers";

const STORE_KEY = "bayprostabexecution";

export const getIndexedDbData = async () => {
  const { staffData, projectWithGO, items, gt } =
    await loadStoreWithDropdowns(STORE_KEY);
  return {
    staffData,
    projectWithGO,
    data: items,
    gt,
  };
};

export const addVatTax = async (data = [], serial = [], vt = 0) => {
  return addVatTaxToStore(STORE_KEY, data, serial, vt);
};

export const addBkash = async (data = [], serial = [], bk = 0, sendCharge = 0) => {
  return addBkashToStore(STORE_KEY, data, serial, bk, sendCharge);
};
