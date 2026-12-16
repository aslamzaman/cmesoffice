const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/**
 * Convert Bengali digits (০-৯) to ASCII digits (0-9).
 * @param {string|number} val
 * @returns {string}
 */
export const toEnglishDigits = (val) => {
  if (val === null || val === undefined) return "";
  return val
    .toString()
    .replace(/[০-৯]/g, (d) => String(bengaliDigits.indexOf(d)));
};

/**
 * Convert ASCII digits (0-9) to Bengali Unicode digits (০-৯).
 * @param {string|number} val
 * @returns {string}
 */
export const convertDigitToUnicode = (val) => {
  if (val === null || val === undefined) return "";
  return val.toString().replace(/\d/g, (digit) => bengaliDigits[digit]);
};

/**
 * Convert number to Unicode Bengali words (up to 99 crore).
 * @param {number} number
 * @returns {string}
 */
export const inwordUnicode = (number) => {
  try {
    const num = Math.round(Math.abs(Number(number)));
    const numToBd = [
      "শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়",
      "দশ", "এগার", "বার", "তের", "চৌদ্দ", "পনের", "ষোল", "সতের", "আঠার", "ঊনিশ",
      "বিশ", "একুশ", "বাইশ", "তেইশ", "চব্বিশ", "পঁচিশ", "ছাব্বিশ", "সাতাশ", "আঠাশ",
      "ঊনত্রিশ", "ত্রিশ", "একত্রিশ", "বত্রিশ", "তেত্রিশ", "চৌত্রিশ", "পঁয়ত্রিশ", "ছত্রিশ",
      "সাঁইত্রিশ", "আটত্রিশ", "ঊনচল্লিশ", "চল্লিশ", "একচল্লিশ", "বিয়াল্লিশ", "তেতাল্লিশ",
      "চুয়াল্লিশ", "পঁয়তাল্লিশ", "ছেচল্লিশ", "সাতচল্লিশ", "আটচল্লিশ", "ঊনপঞ্চাশ", "পঞ্চাশ",
      "একান্ন", "বায়ান্ন", "তিপ্পান্ন", "চুয়ান্ন", "পঞ্চান্ন", "ছাপ্পান্ন", "সাতান্ন", "আটান্ন",
      "ঊনষাট", "ষাট", "একষট্টি", "বাষট্টি", "তেষট্টি", "চৌষট্টি", "পঁয়ষট্টি", "ছেষট্টি", "সাতষট্টি",
      "আটষট্টি", "ঊনসত্তর", "সত্তর", "একাত্তর", "বাহাত্তর", "তিয়াত্তর", "চুয়াত্তর", "পঁচাত্তর", "ছিয়াত্তর",
      "সাতাত্তর", "আটাত্তর", "ঊনআশি", "আশি", "একাশি", "বিরাশি", "তিরাশি", "চুরাশি", "পঁচাশি",
      "ছিয়াশি", "সাতাশি", "আটাশি", "ঊননব্বই", "নব্বই", "একানব্বই", "বিরানব্বই", "তিরানব্বই",
      "চুরানব্বই", "পঁচানব্বই", "ছিয়ানব্বই", "সাতানব্বই", "আটানব্বই", "নিরানব্বই",
    ];

    if (Number.isNaN(num)) return "সংখ্যা ঠিক নাই";
    if (num.toString().length > 9) return "৯ ডিজিটের মধ্যে রাখুন";
    if (num === 0) return numToBd[0];

    const nineDigit = ("000000000" + num).slice(-9);
    const segments = [
      { value: nineDigit.substring(0, 2), suffix: " কোটি " },
      { value: nineDigit.substring(2, 4), suffix: " লক্ষ " },
      { value: nineDigit.substring(4, 6), suffix: " হাজার " },
      { value: nineDigit.substring(6, 7), suffix: " শত " },
      { value: nineDigit.substring(7, 9), suffix: "" },
    ];

    let str = "";
    segments.forEach((segment) => {
      const parsed = parseInt(segment.value, 10);
      if (parsed !== 0) {
        str += `${numToBd[parsed]}${segment.suffix}`;
      }
    });
    return str.trim();
  } catch {
    return "সংখ্যা ঠিক নাই";
  }
};

/**
 * Format number with Indian/Bangladeshi comma separation.
 * @param {number|string} num
 * @param {boolean} isDecimalPart
 * @returns {string}
 */
export const numberWithComma = (num, isDecimalPart = false) => {
  const parsed = Number(num);
  if (Number.isNaN(parsed)) return "0";
  if (isDecimalPart) {
    const [integerPart, decimalPart] = parsed.toFixed(2).split(".");
    const formattedInteger = parseInt(integerPart, 10).toLocaleString("en-IN");
    return `${formattedInteger}.${decimalPart}`;
  }
  const roundNumber = Math.round(parsed);
  return roundNumber.toLocaleString("en-IN");
};

/**
 * Format number with Indian/Bangladeshi commas and Bengali Unicode digits.
 * @param {number|string} num
 * @param {boolean} isDecimalPart
 * @returns {string}
 */
export const numberWithCommaBn = (num, isDecimalPart = false) => {
  return convertDigitToUnicode(numberWithComma(num, isDecimalPart));
};

/**
 * Format date as yyyy-mm-dd for HTML date inputs.
 * @param {Date|string} dt
 * @returns {string}
 */
export const formatedDate = (dt) => {
  if (!dt) return "";
  const newDate = new Date(dt);
  if (Number.isNaN(newDate.getTime())) return "1970-01-01";
  const yyyy = newDate.getFullYear();
  const mm = String(newDate.getMonth() + 1).padStart(2, "0");
  const dd = String(newDate.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

/**
 * Format date as dd.mm.yyyy (or dd.mm.yy).
 * @param {Date|string} dt
 * @param {boolean} isFullYear
 * @returns {string}
 */
export const formatedDateDot = (dt, isFullYear = true) => {
  if (!dt) return "";
  const newDate = new Date(dt);
  if (Number.isNaN(newDate.getTime())) return "";
  const dd = String(newDate.getDate()).padStart(2, "0");
  const mm = String(newDate.getMonth() + 1).padStart(2, "0");
  const yyyy = String(newDate.getFullYear());
  return isFullYear ? `${dd}.${mm}.${yyyy}` : `${dd}.${mm}.${yyyy.slice(2)}`;
};

/**
 * Format date as Bengali Unicode digits dd.mm.yyyy.
 * @param {Date|string} dt
 * @param {boolean} isFullYear
 * @returns {string}
 */
export const formatedDateDotBn = (dt, isFullYear = true) => {
  return convertDigitToUnicode(formatedDateDot(dt, isFullYear));
};

/**
 * Add days to a date string or Date object.
 * @param {Date|string} dt1
 * @param {number} days
 * @returns {Date}
 */
export const dateAdd = (dt1, days) => {
  const resultDate = Date.parse(dt1) + parseFloat(days) * 86400000;
  return new Date(resultDate);
};

/**
 * Sort comparator.
 */
export const sortArray = (a, b) => {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
};
