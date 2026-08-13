import { useState } from "react";
import ProgressBar from "./components/ProgressBar";
import BasicInfo from "./components/BasicInfo";
import MedicalHistory from "./components/MedicalHistory";
import FamilyRelations from "./components/FamilyRelations";
import Confirmation from "./components/Confirmation";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    birthday: "",
    address: "",
    email: "",
    phone: "",
    height: "",
    weight: "",

    drinksAlcohol: "",
    alcoholFrequency: "",

    smokes: "",
    smokingFrequency: "",

    bloodType: "",
    previousConditions: "",

    familyMembers: [
      {
        name: "",
        relationship: "",
        age: "",
      },
    ],
  });

  const nextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const previousPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const submitForm = (e) => {
    e.preventDefault();

    console.log("Submitted Form:", formData);

    setCurrentPage(4);
  };

  return (
    <div className="app">
      <div className="form-container">
        {currentPage < 4 && <ProgressBar currentPage={currentPage} />}

        {currentPage === 1 && (
          <BasicInfo
            formData={formData}
            setFormData={setFormData}
            nextPage={nextPage}
          />
        )}

        {currentPage === 2 && (
          <MedicalHistory
            formData={formData}
            setFormData={setFormData}
            nextPage={nextPage}
            previousPage={previousPage}
          />
        )}

        {currentPage === 3 && (
          <FamilyRelations
            formData={formData}
            setFormData={setFormData}
            previousPage={previousPage}
            submitForm={submitForm}
          />
        )}

        {currentPage === 4 && <Confirmation />}
      </div>
    </div>
  );
}

export default App;
