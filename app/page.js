import Link from "next/link";

export default function HomePage() {
  return (
    <div className="py-12">
      <div className="text-center mb-10">
        <h1 className="text-2xl lg:text-4xl font-bold text-blue-700 mb-2">
          ব্যয় প্রস্তাব ব্যবস্থাপনা (Bayprostab)
        </h1>
        <p className="text-gray-600">
          ইউনিকোড বাংলা ও IndexedDB ভিত্তিক ব্যয় প্রস্তাব এবং ব্যয় প্রস্তাব সম্পাদন সিস্টেম
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Link
          href="/bayprostab"
          className="block p-6 border-2 border-gray-200 rounded-lg shadow-sm hover:border-blue-500 hover:shadow-md transition"
        >
          <h2 className="text-xl font-bold text-blue-700 mb-2">Bayprostab (ব্যয় প্রস্তাব)</h2>
          <p className="text-sm text-gray-600">
            কেন্দ্রীয় ব্যয় প্রস্তাব, সম্পূর্ণ কর্ম ব্যয় পরিকল্পনা, GO খরচের চার্ট এবং বেয়ারার চেক আবেদন তৈরি ও প্রিন্ট করুন।
          </p>
        </Link>

        <Link
          href="/bayprostabexecution"
          className="block p-6 border-2 border-gray-200 rounded-lg shadow-sm hover:border-blue-500 hover:shadow-md transition"
        >
          <h2 className="text-xl font-bold text-blue-700 mb-2">
            Bayprostab Execution (ব্যয় প্রস্তাব সম্পাদন)
          </h2>
          <p className="text-sm text-gray-600">
            অগ্রিম সমন্বয়, সম্পাদিত ব্যয় হিসাব ও ফেরতের বিবরণীসহ ব্যয় প্রস্তাব সম্পাদন প্রতিবেদন তৈরি ও প্রিন্ট করুন।
          </p>
        </Link>

        <Link
          href="/rent"
          className="block p-6 border-2 border-gray-200 rounded-lg shadow-sm hover:border-blue-500 hover:shadow-md transition"
        >
          <h2 className="text-xl font-bold text-blue-700 mb-2">House Rent</h2>
          <p className="text-sm text-gray-600">
            মাসিক বাড়ি ভাড়া, গ্যাস বিল, ভ্যাট ও ট্যাক্সের হিসাবসহ PDF তৈরি করুন।
          </p>
        </Link>
      </div>
    </div>
  );
}
