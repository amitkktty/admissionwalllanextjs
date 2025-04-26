"use client";

import { useState } from "react";

export default function CounsellingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    whatsapp: "",
    parentsName: "",
    parentsMobile: "",
    category: "",
    highestQualification: "",
    currentCity: "",
    currentState: "",
    interestedCourse: "",
    preferredCountry: "",
    intake: "",
    scholarshipInterest: "",
    preferredBudget: "",
    entranceExamsTaken: "",
    examScores: "",
    preferredColleges: "",
    hostelRequired: "",
    studyModePreference: "",
    counsellingStage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
    alert("Thank you! We will contact you shortly.");
    // Here you can connect to your backend or firebase etc
  };

  return (
    <div className="max-w-3xl mx-auto my-10 p-8 bg-white rounded-xl shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Student Counselling Form</h1>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div className="space-y-4">
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              className="w-full border p-3 rounded-md"
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="whatsapp"
              placeholder="WhatsApp Number (optional)"
              value={formData.whatsapp}
              onChange={handleChange}
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                className="w-full border p-3 rounded-md"
                type="text"
                name="currentCity"
                placeholder="Current City"
                value={formData.currentCity}
                onChange={handleChange}
              />
              <input
                className="w-full border p-3 rounded-md"
                type="text"
                name="currentState"
                placeholder="Current State"
                value={formData.currentState}
                onChange={handleChange}
              />
            </div>
          </div>
        )}

        {/* Step 2: Family & Academic Info */}
        {step === 2 && (
          <div className="space-y-4">
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="parentsName"
              placeholder="Father's/Mother's Name"
              value={formData.parentsName}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="parentsMobile"
              placeholder="Parent's Mobile Number"
              value={formData.parentsMobile}
              onChange={handleChange}
            />
            <select
              className="w-full border p-3 rounded-md"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="highestQualification"
              placeholder="Highest Qualification"
              value={formData.highestQualification}
              onChange={handleChange}
            />
          </div>
        )}

        {/* Step 3: Course Preferences */}
        {step === 3 && (
          <div className="space-y-4">
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="interestedCourse"
              placeholder="Interested Course"
              value={formData.interestedCourse}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="preferredCountry"
              placeholder="Preferred Country (India/Abroad)"
              value={formData.preferredCountry}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="intake"
              placeholder="Preferred Intake (e.g., Fall 2025)"
              value={formData.intake}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="preferredBudget"
              placeholder="Preferred Budget (Total Fees Range)"
              value={formData.preferredBudget}
              onChange={handleChange}
            />
            <select
              className="w-full border p-3 rounded-md"
              name="scholarshipInterest"
              value={formData.scholarshipInterest}
              onChange={handleChange}
            >
              <option value="">Need Scholarship Assistance?</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        )}

        {/* Step 4: Exam & Other Preferences */}
        {step === 4 && (
          <div className="space-y-4">
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="entranceExamsTaken"
              placeholder="Entrance Exams Taken (e.g., NEET, JEE, IELTS)"
              value={formData.entranceExamsTaken}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="examScores"
              placeholder="Exam Scores (Optional)"
              value={formData.examScores}
              onChange={handleChange}
            />
            <input
              className="w-full border p-3 rounded-md"
              type="text"
              name="preferredColleges"
              placeholder="Preferred Colleges/Universities (Optional)"
              value={formData.preferredColleges}
              onChange={handleChange}
            />
            <select
              className="w-full border p-3 rounded-md"
              name="hostelRequired"
              value={formData.hostelRequired}
              onChange={handleChange}
            >
              <option value="">Hostel/Accommodation Required?</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <select
              className="w-full border p-3 rounded-md"
              name="studyModePreference"
              value={formData.studyModePreference}
              onChange={handleChange}
            >
              <option value="">Study Mode Preference</option>
              <option value="On-Campus">On-Campus</option>
              <option value="Online">Online</option>
              <option value="Hybrid">Hybrid (Mix)</option>
            </select>
            <select
              className="w-full border p-3 rounded-md"
              name="counsellingStage"
              value={formData.counsellingStage}
              onChange={handleChange}
            >
              <option value="">Current Stage</option>
              <option value="Researching Options">Researching Options</option>
              <option value="Applied to Colleges">Applied to Colleges</option>
              <option value="Received Offers">Received Offers</option>
              <option value="Finalizing Admission">Finalizing Admission</option>
            </select>
          </div>
        )}

        {/* Step Buttons */}
        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2 bg-gray-300 rounded-md"
            >
              Previous
            </button>
          )}
          {step < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-6 py-2 bg-blue-600 text-white rounded-md"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 text-white rounded-md"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
