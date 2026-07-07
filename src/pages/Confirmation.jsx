import { useNavigate } from "react-router-dom";

function Confirmation() {
  const navigate = useNavigate();

  const issue = JSON.parse(localStorage.getItem("issue")) || {};
  const category = localStorage.getItem("category") || "Not Selected";

  const referenceId =
    "CC-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-100 flex justify-center items-center p-5">

      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">

        <div className="text-center">

          <div className="text-7xl animate-bounce">
            ✅
          </div>

          <h1 className="text-3xl font-bold text-green-600 mt-4">
            Report Submitted Successfully
          </h1>

          <p className="text-gray-500 mt-2">
            Thank you for helping improve your city.
          </p>

        </div>

        <div className="bg-gray-50 rounded-2xl mt-8 p-5 shadow">

          <p className="font-semibold">
            Reference ID
          </p>

          <p className="text-blue-600 font-bold text-lg">
            {referenceId}
          </p>

          <hr className="my-4"/>

          <p>
            <strong>Category:</strong> {category}
          </p>

          <p className="mt-3">
            <strong>Description:</strong>
          </p>

          <p className="text-gray-700">
            {issue.description}
          </p>

          <p className="mt-3">
            <strong>Photo:</strong>
          </p>

          <p>
            {issue.photo}
          </p>

        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
        >
          Submit Another Report
        </button>

      </div>

    </div>
  );
}

export default Confirmation;