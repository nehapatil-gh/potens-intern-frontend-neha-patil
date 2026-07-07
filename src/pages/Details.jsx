import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Details() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState("en");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);

  // Voice Input
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language === "en" ? "en-IN" : "mr-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      setDescription(event.results[0][0].transcript);
    };

    recognition.start();
  };

  // Submit
  const handleSubmit = () => {
    if (description.trim() === "") {
      alert(
        language === "en"
          ? "Please enter issue description."
          : "कृपया समस्येचे वर्णन लिहा."
      );
      return;
    }

    const issue = {
      description,
      photo: photo ? photo.name : "No Photo Uploaded",
    };

    localStorage.setItem("issue", JSON.stringify(issue));

    navigate("/confirmation");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex justify-center items-center p-5">

      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md p-6">

        {/* Language Toggle */}
        <div className="flex justify-end">
          <button
            onClick={() =>
              setLanguage(language === "en" ? "mr" : "en")
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            {language === "en" ? "मराठी" : "English"}
          </button>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-blue-700 text-center mt-4">
          {language === "en"
            ? "Issue Details"
            : "समस्येचा तपशील"}
        </h1>

        <p className="text-center text-gray-500 mt-2">
          {language === "en"
            ? "Describe the civic issue"
            : "तुमची समस्या लिहा"}
        </p>

        {/* Description */}
        <label className="font-semibold mt-6 block">
          {language === "en" ? "Description" : "वर्णन"}
        </label>

        <textarea
          className="w-full mt-2 border rounded-xl p-3 h-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={
            language === "en"
              ? "Describe your issue..."
              : "तुमची समस्या लिहा..."
          }
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />

        {/* Character Counter */}
        <div className="text-right text-gray-500 text-sm">
          {description.length}/500
        </div>

        {/* Voice Button */}
        <button
          onClick={startVoice}
          className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl transition"
        >
          {language === "en"
            ? "🎤 Start Voice Input"
            : "🎤 आवाजाने लिहा"}
        </button>

        {/* Upload Photo */}
        <label className="font-semibold mt-6 block">
          {language === "en"
            ? "Upload Photo"
            : "फोटो अपलोड करा"}
        </label>

        <input
          type="file"
          accept="image/*"
          className="mt-2 w-full"
          onChange={(e) => setPhoto(e.target.files[0])}
        />

        {/* Preview */}
        {photo && (
          <img
            src={URL.createObjectURL(photo)}
            alt="Preview"
            className="mt-4 rounded-2xl shadow-lg border h-56 w-full object-cover"
          />
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold transition"
        >
          {language === "en"
            ? "Submit →"
            : "सबमिट करा →"}
        </button>

      </div>
    </div>
  );
}

export default Details;