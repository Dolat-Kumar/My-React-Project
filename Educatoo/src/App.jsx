import { HashRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import Home from "./Pages/Home.jsx";
import Admission from "./Pages/Admission.jsx";
import Courses from "./Pages/Courses.jsx";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Admission" element={<Admission />} />
                <Route path="/Courses" element={<Courses />} />
            </Routes>
        </Router>
    );
}
