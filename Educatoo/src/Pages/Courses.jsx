import React from "react";
import Navbar from "../Components/HomeComponent/navbar";
import Coursescmpnt from "../Components/CourseComponent/Courses"
import Footer from "../Components/HomeComponent/footer";
import "../Components/body.css";

export default function Courses() {
    return (
        <>
        <Navbar />
        <Coursescmpnt />
        <Footer />
        </>
    );
}
