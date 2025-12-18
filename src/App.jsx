import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ValidatedForm from "./form";
import ThankYou from "./ThankYou";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ValidatedForm />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </Router>
  );
}


