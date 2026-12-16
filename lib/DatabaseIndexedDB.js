import { createStore, get, set, del } from "idb-keyval";

const bayprostabStore =
  typeof window !== "undefined"
    ? createStore("bayprostab-db", "bayprostab-store")
    : null;

/**
 * Retrieve an array from IndexedDB by key.
 * @param {string} key
 * @returns {Promise<Array>}
 */
export const getDataFromIndexedDB = async (key) => {
  if (!bayprostabStore) return [];
  try {
    const data = await get(key, bayprostabStore);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error retrieving data from IndexedDB:", error);
    return [];
  }
};

/**
 * Add an item to an array stored in IndexedDB.
 * @param {string} key
 * @param {Object} item
 * @returns {Promise<string>}
 */
export const addDataToIndexedDB = async (key, item) => {
  if (!bayprostabStore) return "IndexedDB is unavailable.";
  try {
    const data = await getDataFromIndexedDB(key);
    data.push(item);
    await set(key, data, bayprostabStore);
    return `তথ্য সফলভাবে সংরক্ষণ করা হয়েছে। (ID: ${item.id})`;
  } catch (error) {
    console.error("Error adding item to IndexedDB:", error);
    return "তথ্য সংরক্ষণ ব্যর্থ হয়েছে।";
  }
};

/**
 * Update an item by ID inside an IndexedDB array.
 * @param {string} key
 * @param {string|number} id
 * @param {Object} updatedItem
 * @returns {Promise<string>}
 */
export const updateDataToIndexedDB = async (key, id, updatedItem) => {
  if (!bayprostabStore) return "IndexedDB is unavailable.";
  try {
    const data = await getDataFromIndexedDB(key);
    const updatedData = data.map((item) =>
      String(item.id) === String(id) ? updatedItem : item
    );
    await set(key, updatedData, bayprostabStore);
    return `তথ্য সফলভাবে হালনাগাদ করা হয়েছে। (ID: ${id})`;
  } catch (error) {
    console.error("Error updating data in IndexedDB:", error);
    return "তথ্য হালনাগাদ ব্যর্থ হয়েছে।";
  }
};

/**
 * Delete an item by ID from an IndexedDB array.
 * @param {string} key
 * @param {string|number} id
 * @returns {Promise<string>}
 */
export const deleteDataFromIndexedDB = async (key, id) => {
  if (!bayprostabStore) return "IndexedDB is unavailable.";
  try {
    const data = await getDataFromIndexedDB(key);
    const updatedData = data.filter((item) => String(item.id) !== String(id));
    if (updatedData.length === data.length) {
      return `আইটেম খুঁজে পাওয়া যায়নি। (ID: ${id})`;
    }
    await set(key, updatedData, bayprostabStore);
    return `তথ্য সফলভাবে মুছে ফেলা হয়েছে। (ID: ${id})`;
  } catch (error) {
    console.error("Error deleting data from IndexedDB:", error);
    return "তথ্য মুছতে ব্যর্থ হয়েছে।";
  }
};

/**
 * Delete an entire key from IndexedDB.
 * @param {string} key
 * @returns {Promise<string>}
 */
export const deleteKeyFromIndexedDB = async (key) => {
  if (!bayprostabStore) return "IndexedDB is unavailable.";
  try {
    await del(key, bayprostabStore);
    return "সব তথ্য সফলভাবে মুছে ফেলা হয়েছে।";
  } catch (error) {
    console.error("Error deleting key from IndexedDB:", error);
    return "তথ্য মুছতে ব্যর্থ হয়েছে।";
  }
};

/**
 * Overwrite a key in IndexedDB with new data.
 * @param {string} key
 * @param {any} value
 * @returns {Promise<string>}
 */
export const setDataToIndexedDB = async (key, value) => {
  if (!bayprostabStore) return "IndexedDB is unavailable.";
  try {
    await set(key, value, bayprostabStore);
    return "তথ্য সফলভাবে আপলোড করা হয়েছে।";
  } catch (error) {
    console.error("Error setting data in IndexedDB:", error);
    return "তথ্য আপলোড ব্যর্থ হয়েছে।";
  }
};
