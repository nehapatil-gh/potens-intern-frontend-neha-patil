import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Category() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState("en");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    { icon: "🛣️", en: "Roads", mr: "रस्ते" },
    { icon: "💡", en: "Electricity", mr: "वीज" },
    { icon: "💧", en: "Water", mr: "पाणी" },
    { icon: "🗑️", en: "Garbage", mr: "कचरा" },
    { icon: "🌳", en: "Parks", mr: "उद्याने" },
    { icon: "📢", en: "Others", mr: "इतर" },
  ];

  const handleContinue = () => {
    if (!selectedCategory) {
      alert(
        language === "en"
          ? "Please select a category."
          : "कृपया एक विभाग निवडा."
      );
      return;
    }

    localStorage.setItem("category", selectedCategory);
    navigate("/details");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex justify-center items-center p-5">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">
            CivicConnect
          </h1>

          <button
            onClick={() =>
              setLanguage(language === "en" ? "mr" : "en")
            }
            className="bg-blue-600 text-white px-3 py-2 rounded-xl"
          >
            {language === "en" ? "मराठी" : "English"}
          </button>
        </div>

        <p className="text-gray-600 text-center mb-6">
          {language === "en"
            ? "Report a Civic Issue"
            : "नागरिक समस्या नोंदवा"}
        </p>

        <div className="grid grid-cols-2 gap-4">
          {categories.map((item) => (
            <div
              key={item.en}
              onClick={() => setSelectedCategory(item.en)}
              className={`rounded-2xl p-5 text-center cursor-pointer shadow transition-all duration-300 ${
                selectedCategory === item.en
                  ? "bg-blue-600 text-white"
                  : "bg-blue-50 hover:bg-blue-100 hover:scale-105"
              }`}
            >
              <div className="text-4xl">{item.icon}</div>

              <h2 className="mt-2 font-semibold">
                {language === "en" ? item.en : item.mr}
              </h2>
            </div>
          ))}
        </div>

        <button
          onClick={handleContinue}
          disabled={!selectedCategory}
          className={`w-full mt-8 py-3 rounded-2xl text-lg font-semibold transition ${
            selectedCategory
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {language === "en" ? "Continue →" : "पुढे →"}
        </button>

      </div>
    </div>
  );
}

export default Category;