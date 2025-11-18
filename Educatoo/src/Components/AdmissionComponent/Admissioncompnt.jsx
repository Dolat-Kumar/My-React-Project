import React from "react";
import  "./Admission.css";





export default function Admissioncmpnt(){
    return(
        <>
            <div className="heading">
        <h1>Admission Open!</h1>
    </div>
    <div className="admission-info">
        <p>
            Join Educatoo today and take the first step towards a brighter future!
            Our admission process is simple and straightforward. Follow the steps
            below to apply:
        </p>
        <ol>
            <li><span className="li-color">Fill out the online application form on our website.</span></li>
            <li>
                <span className="li-color">Submit the required documents, including transcripts and
                    identification.</span>
                    
                </li>
                <li><span className="li-color">Pay the application fee.</span></li>
                <li><span className="li-color"> Attend an interview (if applicable).</span></li>
            </ol>
            <p>For more information, please contact our admissions office at</p>
            <p className="colorchng">Email: <span>kumardolat2005@gmail.com</span></p>
            <p className="colorchng">Phone: <span>1231256464789789</span></p>
        </div>
        
    <div className="admissionform">
        <h2>Admission Form</h2>
        <form>
        <label for="name">Full Name:</label><br />
        <input type="text" id="name" name="name" required /><br /><br />
        
        <label for="email">Email Address:</label><br />
        <input type="email" id="email" name="email" required /><br /><br />

        <label for="phone">Phone Number:</label><br />
        <input type="number" id="phone" name="phone" required /><br /><br />
        
        <label for="courseslsit">Course Interested In:</label><br />
        <select id="courseslsit" name="courseslsit">
            <option value="select Courses"> Select Courses</option>
            <option value="Intro to Programming">Intro to Programming</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Science">Data Science</option>
            <option value="Machine Learning">Machine Learning</option>
        </select>

        <input type="submit" value="Submit" className="submit" />
      </form>
    </div>
        
        
        
        
        
        
        </>
    )
}