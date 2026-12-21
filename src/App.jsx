import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import IceirPage from "./iceir/IceirPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<IceirPage />} />
        <Route path="/iceir" element={<IceirPage />} />
        <Route path="/iceir/about" element={<IceirPage subpage="about" />} />
        <Route path="/iceir/about-iceir" element={<IceirPage subpage="aiceir" />} />
        <Route path="/iceir/laboratory-facilities" element={<IceirPage subpage="laboratory-facilities" />} />
        <Route path="/iceir/vc-message" element={<IceirPage subpage="vc-message" />} />
        <Route path="/iceir/cif" element={<IceirPage subpage="cif" />} />
        <Route path="/iceir/irl-car" element={<IceirPage subpage="irl-car" />} />
        <Route path="/iceir/irl-car-service-charges" element={<IceirPage subpage="irl-car-sc" />} />
        <Route path="/iceir/irl-bar" element={<IceirPage subpage="irl-bar" />} />
        <Route path="/iceir/irl-bar-service-charges" element={<IceirPage subpage="irl-bar-sc" />} />
        <Route path="/iceir/working-structure" element={<IceirPage subpage="working-structure" />} />
        <Route path="/iceir/r-and-d-cell" element={<IceirPage subpage="r-and-d-cell" />} />
        <Route path="/iceir/downloads" element={<IceirPage subpage="downloads" />} />
        <Route path="/iceir/contact-us" element={<IceirPage subpage="contact-us" />} />
        <Route path="/iceir/blog/:slug" element={<IceirPage />} />
        <Route path="*" element={<Navigate to="/iceir" replace />} />
      </Routes>
    </Router>
  );
}
