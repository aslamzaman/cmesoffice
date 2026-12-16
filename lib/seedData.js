import { getDataFromIndexedDB, setDataToIndexedDB } from "@/lib/DatabaseIndexedDB";

export const defaultStaffData = [
  {
    id: "1733759251576",
    nameEn: "Md. Omar Faruque Haider",
    nameBn: "মো: ওমর ফারুক হায়দার",
    gender: "Male",
    postEn: "Executive Director",
    postBn: "নির্বাহী পরিচালক",
  },
  {
    id: "1733759260288",
    nameEn: "Apurba Roy",
    nameBn: "অপূর্ব রায়",
    gender: "Male",
    postEn: "Deputy Project Coordinator",
    postBn: "ডেপুটি প্রজেক্ট কো-অর্ডিনেটর",
  },
  {
    id: "1733759268600",
    nameEn: "Sk. Shamsuzzaman",
    nameBn: "শেখ সামছুজ্জামান",
    gender: "Male",
    postEn: "Senior Program Manager",
    postBn: "সিনিয়র প্রোগ্রাম ম্যানেজার",
  },
  {
    id: "1733759278392",
    nameEn: "Md. Mofigul Huq",
    nameBn: "মোঃ মফিজুল হক",
    gender: "Male",
    postEn: "Program Manager",
    postBn: "প্রোগ্রাম ম্যানেজার",
  },
  {
    id: "1733759288576",
    nameEn: "Aslam Zaman",
    nameBn: "আসলাম জামান",
    gender: "Male",
    postEn: "Senior Program Organizer",
    postBn: "সিনিয়র প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759300600",
    nameEn: "Md. Zohurul Haque",
    nameBn: "মোঃ জহুরুল হক",
    gender: "Male",
    postEn: "Senior Program Organizer",
    postBn: "সিনিয়র প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759311904",
    nameEn: "Md. Abul Kashem",
    nameBn: "মো: আবুল কাশেম",
    gender: "Male",
    postEn: "Senior Program Organizer",
    postBn: "সিনিয়র প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759321567",
    nameEn: "Gita Mitra",
    nameBn: "গীতা মিত্র",
    gender: "Female",
    postEn: "Senior Program Organizer",
    postBn: "সিনিয়র প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759332543",
    nameEn: "Dewan Emrul Kayes",
    nameBn: "দেওয়ান ইমরুল কায়েস",
    gender: "Male",
    postEn: "Senior Program Organizer",
    postBn: "সিনিয়র প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759342943",
    nameEn: "Amit Kumare Mohury",
    nameBn: "অমিত কুমার মহুরী",
    gender: "Male",
    postEn: "Program Organizer",
    postBn: "প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759352087",
    nameEn: "Zakia Akter",
    nameBn: "জাকিয়া আক্তার",
    gender: "Female",
    postEn: "Program Organizer",
    postBn: "প্রোগ্রাম অর্গানাইজার",
  },
  {
    id: "1733759362399",
    nameEn: "Md. Abdur Rahman",
    nameBn: "মো: আব্দুর রহমান",
    gender: "Male",
    postEn: "Program Organizer(Inc)",
    postBn: "পিও (ইনচার্জ)",
  },
  {
    id: "1733759376087",
    nameEn: "Mohammad Rejaul Karim",
    nameBn: "মোহাম্মদ রেজাউল করিম",
    gender: "Male",
    postEn: "Program Organizer(Inc)",
    postBn: "পিও (ইনচার্জ)",
  },
  {
    id: "1733759385479",
    nameEn: "Al-Amin Hossain",
    nameBn: "আল আমিন হোসেন",
    gender: "Male",
    postEn: "Program Assistant",
    postBn: "প্রোগ্রাম অ্যাসিস্ট্যান্ট",
  },
  {
    id: "1733759393831",
    nameEn: "Md. Tuhin Akter",
    nameBn: "মো: তুহিন আক্তার",
    gender: "Male",
    postEn: "Program Assistant",
    postBn: "প্রোগ্রাম অ্যাসিস্ট্যান্ট",
  },
  {
    id: "1733759401215",
    nameEn: "Md. Liton Patuary",
    nameBn: "মোঃ লিটন পাটোয়ারী",
    gender: "Male",
    postEn: "General Assistant",
    postBn: "সাধারন সহকারী",
  },
  {
    id: "1733759411647",
    nameEn: "Md. Jasim Uddin",
    nameBn: "মো: জসিম উদ্দিন",
    gender: "Male",
    postEn: "General Assistant",
    postBn: "সাধারন সহকারী",
  },
  {
    id: "1733759422559",
    nameEn: "Md. Abul Bashar",
    nameBn: "মো: আবুল বাশার",
    gender: "Male",
    postEn: "DRIVER",
    postBn: "গাড়ী চালক",
  },
  {
    id: "1733759431295",
    nameEn: "Md. Jamal Uddin",
    nameBn: "মো: জামাল উদ্দিন",
    gender: "Male",
    postEn: "DRIVER",
    postBn: "গাড়ী চালক",
  },
  {
    id: "1733759441695",
    nameEn: "Ms. Marzina Khatun",
    nameBn: "মোছা: মর্জিনা খাতুন",
    gender: "Female",
    postEn: "CLEANER",
    postBn: "পরিচ্ছন্নতা কর্মী",
  },
   {
    id: "1797398967942",
    nameEn: "Assaduzzaman Akash",
    nameBn: "আসাদুজ্জামান আকাশ",
    gender: "Male",
    postEn: "Student",
    postBn: "ছাত্র",
  },
];

export const defaultProjectData = [
  { id: "1733759017410", name: "3rd AC" },
  { id: "1733759026418", name: "3rd AC Field" },
  { id: "1733759035922", name: "CateringField" },
  { id: "1733759044330", name: "COL" },
  { id: "1733759053170", name: "CORE" },
  { id: "1733759062450", name: "EDM" },
  { id: "1733759071586", name: "GO" },
  { id: "1733759081058", name: "IDCOL" },
  { id: "1733759089977", name: "MC" },
  { id: "1733759097721", name: "PLAN" },
  { id: "1733759107553", name: "SDC & SIDA" },
  { id: "1733759117345", name: "Trade AC" },
  { id: "1733759125297", name: "TrustFund" },
  { id: "1733759133785", name: "Unicef" },
  { id: "1733759143105", name: "YSES" },
];

/**
 * Ensure IndexedDB has seeded staff and project lists.
 */
export const ensureSeedData = async () => {
  const [staffs, projects] = await Promise.all([
    getDataFromIndexedDB("staff"),
    getDataFromIndexedDB("project"),
  ]);

  let finalStaffs = staffs;
  let finalProjects = projects;

  if (!staffs.length) {
    await setDataToIndexedDB("staff", defaultStaffData);
    finalStaffs = defaultStaffData;
  }

  if (!projects.length) {
    await setDataToIndexedDB("project", defaultProjectData);
    finalProjects = defaultProjectData;
  }

  return { staffs: finalStaffs, projects: finalProjects };
};
