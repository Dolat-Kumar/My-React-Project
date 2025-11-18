import React from "react";
import './heading.css';



export default function Heading() {
    return (
        <>
        <section>
      <div className="above-space">
        <div className="container1">
          <div className="contant">
            <h1>
              <span>Learn With</span>
              <span className="color_gradent"> Educatoo</span>
            </h1>
            <div className="discription">
              <span>Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Corporis dolore ad magni voluptas esse pariatur sapiente?
                Reiciendis dicta laborum vero!</span>
            </div>
            <a href="/Admission" className="button" target="_blank"><span>Apply Now</span></a>
          </div>
        </div>
      </div>
      <div className="selection-title">
        <div className="display-title-heading">
          Our Faculty
        </div>
      </div>
    </section>
        
        
        
        
        
        </>
    );
}
