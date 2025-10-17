"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const educationTypes = [
  { value: "highschool", label: "High School" },
  { value: "undergrad", label: "Undergraduate" },
  { value: "postgrad", label: "Postgraduate" },
];

const boards = [
  { value: "cbse", label: "CBSE" },
  { value: "icse", label: "ICSE" },
  { value: "ib", label: "IB" },
  { value: "state", label: "State Board" },
];

const tests = [
  { name: "SAT", score: "" },
  { name: "ACT", score: "" },
  { name: "IELTS", score: "" },
  { name: "TOEFL", score: "" },
  { name: "GRE", score: "" },
];

export default function TestApplyForm() {
  const [educationList, setEducationList] = useState([
    { type: "", board: "", school: "", year: "", score: "" },
  ]);

  const [userDetails, setUserDetails] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    nationality: "",
    passport: "",
    phone: "",
    email: "",
    address: "",
  });

  const [testScores, setTestScores] = useState(tests);
  const [preferences, setPreferences] = useState({
    preferredCountry: "",
    preferredCourse: "",
    preferredIntake: "",
  });

  const handleEduChange = (index, field, value) => {
    const updated = [...educationList];
    updated[index][field] = value;
    setEducationList(updated);
  };

  const handleUserChange = (field, value) => {
    setUserDetails({ ...userDetails, [field]: value });
  };

  const handleTestScoreChange = (index, value) => {
    const updated = [...testScores];
    updated[index].score = value;
    setTestScores(updated);
  };

  const handlePrefChange = (field, value) => {
    setPreferences({ ...preferences, [field]: value });
  };

  const addEducation = () => {
    setEducationList([
      ...educationList,
      { type: "", board: "", school: "", year: "", score: "" },
    ]);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">College Application Form</h1>

      {/* Personal Details */}
      <Card className="bg-white shadow p-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="First Name"
            value={userDetails.firstName}
            onChange={(e) => handleUserChange("firstName", e.target.value)}
          />
          <Input
            placeholder="Last Name"
            value={userDetails.lastName}
            onChange={(e) => handleUserChange("lastName", e.target.value)}
          />
          <Input
            placeholder="Date of Birth (YYYY-MM-DD)"
            value={userDetails.dob}
            onChange={(e) => handleUserChange("dob", e.target.value)}
          />
          <Input
            placeholder="Gender"
            value={userDetails.gender}
            onChange={(e) => handleUserChange("gender", e.target.value)}
          />
          <Input
            placeholder="Nationality"
            value={userDetails.nationality}
            onChange={(e) => handleUserChange("nationality", e.target.value)}
          />
          <Input
            placeholder="Passport Number"
            value={userDetails.passport}
            onChange={(e) => handleUserChange("passport", e.target.value)}
          />
          <Input
            placeholder="Phone Number"
            value={userDetails.phone}
            onChange={(e) => handleUserChange("phone", e.target.value)}
          />
          <Input
            placeholder="Email Address"
            value={userDetails.email}
            onChange={(e) => handleUserChange("email", e.target.value)}
          />
          <Textarea
            placeholder="Home Address"
            value={userDetails.address}
            onChange={(e) => handleUserChange("address", e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Education Background */}
      <h2 className="text-xl font-semibold">Education Background</h2>
      {educationList.map((edu, index) => (
        <Card key={index} className="bg-white shadow p-4">
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium">
                Education Type
              </label>
              <Select
                onValueChange={(val) => handleEduChange(index, "type", val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {educationTypes.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Board</label>
              <Select
                onValueChange={(val) => handleEduChange(index, "board", val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select board" />
                </SelectTrigger>
                <SelectContent>
                  {boards.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input
              value={edu.school}
              onChange={(e) => handleEduChange(index, "school", e.target.value)}
              placeholder="School/College Name"
            />
            <Input
              value={edu.year}
              onChange={(e) => handleEduChange(index, "year", e.target.value)}
              placeholder="Passing Year"
            />
            <Input
              value={edu.score}
              onChange={(e) => handleEduChange(index, "score", e.target.value)}
              placeholder="Score / Grade"
            />
          </CardContent>
        </Card>
      ))}
      <Button onClick={addEducation}>+ Add More Education</Button>

      {/* Test Scores */}
      <h2 className="text-xl font-semibold">Test Scores</h2>
      <Card className="bg-white shadow p-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testScores.map((test, index) => (
            <Input
              key={test.name}
              placeholder={`${test.name} Score`}
              value={test.score}
              onChange={(e) => handleTestScoreChange(index, e.target.value)}
            />
          ))}
        </CardContent>
      </Card>

      {/* Preferences */}
      <h2 className="text-xl font-semibold">Preferences</h2>
      <Card className="bg-white shadow p-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Preferred Country"
            value={preferences.preferredCountry}
            onChange={(e) =>
              handlePrefChange("preferredCountry", e.target.value)
            }
          />
          <Input
            placeholder="Preferred Course"
            value={preferences.preferredCourse}
            onChange={(e) =>
              handlePrefChange("preferredCourse", e.target.value)
            }
          />
          <Input
            placeholder="Preferred Intake (e.g. Fall 2025)"
            value={preferences.preferredIntake}
            onChange={(e) =>
              handlePrefChange("preferredIntake", e.target.value)
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
