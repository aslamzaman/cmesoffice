import { evaluate } from "mathjs";
import {
  addDataToIndexedDB,
  getDataFromIndexedDB,
} from "@/lib/DatabaseIndexedDB";
import { ensureSeedData } from "@/lib/seedData";
import { sortArray, toEnglishDigits } from "@/lib/utils";

/**
 * Safely evaluate a numeric or arithmetic expression string (supports Bengali digits).
 * @param {string|number} expr
 * @returns {number}
 */
export const safeEvaluateAmount = (expr) => {
  const normalized = toEnglishDigits(expr ?? "").trim();
  if (!normalized) return 0;
  try {
    const result = evaluate(`0+(${normalized})`);
    return Number.isFinite(Number(result)) ? Number(result) : 0;
  } catch {
    return 0;
  }
};

/**
 * Load seeded staff/project dropdown data and compute item subtotals from IndexedDB.
 * @param {string} storeKey
 */
export const loadStoreWithDropdowns = async (storeKey) => {
  try {
    const [{ staffs, projects }, storedItems] = await Promise.all([
      ensureSeedData(),
      getDataFromIndexedDB(storeKey),
    ]);

    const staffData = [...staffs].sort((a, b) =>
      sortArray((a.nameEn || "").toUpperCase(), (b.nameEn || "").toUpperCase())
    );

    const withoutGO = projects
      .filter((p) => p.name !== "GO")
      .sort((a, b) =>
        sortArray((a.name || "").toUpperCase(), (b.name || "").toUpperCase())
      );
    const projectWithGO = [{ id: "1733394915043", name: "GO" }, ...withoutGO];

    const items = storedItems.map((entry) => {
      const nosNum = parseFloat(toEnglishDigits(entry.nos)) || 0;
      const evalTaka = safeEvaluateAmount(entry.taka);
      const subtotal = nosNum * evalTaka;
      return {
        ...entry,
        nosNum,
        evalTaka,
        subtotal,
      };
    });

    const gt = items.reduce((sum, item) => sum + (parseFloat(item.subtotal) || 0), 0);
    return { staffData, projectWithGO, items, gt };
  } catch (error) {
    console.error(`Error loading ${storeKey}:`, error);
    return { staffData: [], projectWithGO: [], items: [], gt: 0 };
  }
};

/**
 * Add a Unicode Bengali VAT & Tax item to IndexedDB for selected item indices.
 */
export const addVatTaxToStore = async (storeKey, data = [], serial = [], vt = 0) => {
  try {
    const filtered = data.filter((_, i) =>
      serial.some((idx) => parseInt(idx, 10) === i)
    );
    const tk = filtered.reduce((sum, c) => sum + (parseFloat(c.subtotal) || 0), 0);
    const vatTaxPercent = Math.round(tk * (vt / 100));

    const newObject = {
      id: Date.now(),
      item: `ভ্যাট এবং ট্যাক্স (${vt}%)`,
      nos: 1,
      taka: vatTaxPercent,
    };

    return await addDataToIndexedDB(storeKey, newObject);
  } catch (error) {
    console.error("Error adding VAT & Tax:", error);
    return "ভ্যাট ও ট্যাক্স যোগ করতে সমস্যা হয়েছে।";
  }
};

/**
 * Add a Unicode Bengali Bkash charge item to IndexedDB for selected item indices.
 */
export const addBkashToStore = async (
  storeKey,
  data = [],
  serial = [],
  bk = 0,
  sendCharge = 0
) => {
  try {
    const filtered = data.filter((_, i) =>
      serial.some((idx) => parseInt(idx, 10) === i)
    );
    const tk = filtered.reduce((sum, c) => sum + (parseFloat(c.subtotal) || 0), 0);
    const bkashCharge = Math.round(tk * (bk / 1000));
    const totalSendCharge = filtered.length * sendCharge;

    const newObject = {
      id: Date.now(),
      item: `চার্জ: (বিকাশ= ${bk}, সেন্ড= ${sendCharge})`,
      nos: 1,
      taka: bkashCharge + totalSendCharge,
    };

    return await addDataToIndexedDB(storeKey, newObject);
  } catch (error) {
    console.error("Error adding Bkash charge:", error);
    return "বিকাশ চার্জ যোগ করতে সমস্যা হয়েছে।";
  }
};
