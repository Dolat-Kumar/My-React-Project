import React from "react";
import Navbar from '../Components/HomeComponent/navbar';
import Heading from '../Components/HomeComponent/heading';
import OurFaculty from '../Components/HomeComponent/ourfaculty';
import OurAlumni from '../Components/HomeComponent/ouralumni';
import Feedback from '../Components/HomeComponent/feedback';
import Footer from '../Components/HomeComponent/footer';
import "../Components/body.css";

export default function Home() {
    return (
        <>
            <Navbar />
            <Heading />
            <OurFaculty />
            <OurAlumni />
            <Feedback />
            <Footer />
        </>
    );
}
