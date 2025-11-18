import React from "react";
import "./Courses.css"


export default function Coursescmpnt() {
  return (
    <>
      <div className="container-courses">
        <h1>
          <span className="heading2"> Our Courses</span>
        </h1>
        <p>
          Educatoo is your gateway to innovative online learning, featuring
          comprehensive programs in programming, web development, data science,
          and additional disciplines. We are dedicated to empowering learners
          globally, fostering growth and success in every endeavor.
        </p>
      </div>

      <section className="courses">
        <div className="course-card">
          <img src="/Intro toprogramming.jpg" alt="Course 1 Image" />
          <h2>Course 1: Introduction to Programming</h2>
          <p>
            Learn the basics of programming using Python. This course covers
            fundamental concepts and practical applications.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 8 weeks, &nbsp; 3 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $199
          </div>
          <a href="">Enroll Now</a>
        </div>

        <div className="course-card">
          <img src="/Webdeveloper.avif" alt="Course 2 Image" />
          <h2>Course 2: Advanced Web Development</h2>
          <p>
            Dive deeper into web development with advanced techniques in HTML,
            CSS, JavaScript, and modern frameworks.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 10 weeks, &nbsp; 4 hours/week
            <br />
            <strong>Level: </strong> Intermediate &nbsp; & Advanced
            <br />
            <strong>Price: </strong> $299
          </div>
          <a href="">Enroll Now</a>
        </div>

        <div className="course-card">
          <img src="/DSA.jpg" alt="Course 3 Image" />
          <h2>Course 3: Data Science Fundamentals</h2>
          <p>
            Explore the world of data science, including data analysis,
            visualization, and machine learning basics.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 12 weeks, &nbsp; 5 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $399
          </div>
          <a href="">Enroll Now</a>
        </div>

        <div className="course-card">
          <img src="/Machine learning.jpg" alt="Course 4 Image" />
          <h2>Course 4: Machine Learning Basics</h2>
          <p>
            Understand the principles of machine learning and how to implement
            algorithms using popular libraries.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 14 weeks, &nbsp; 6 hours/week
            <br />
            <strong>Level: </strong> Intermediate &nbsp; & Advanced
            <br />
            <strong>Price: </strong> $499
          </div>
          <a href="">Enroll Now</a>
        </div>

        <div className="course-card">
          <img src="/Cloud.png" alt="Course 5 Image" />
          <h2>Course 5: Cloud Computing Essentials</h2>
          <p>
            Get introduced to cloud computing concepts, services, and deployment
            models with hands-on labs.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 10 weeks, &nbsp; 4 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $299
          </div>
          <a href="">Enroll Now</a>
        </div>
        <div className="course-card">
          <img src="/C++.jpg" alt="Course 6 Image" />
          <h2>Course 6: C++ Programming</h2>
          <p>
            Learn the fundamentals of C++ programming, including object-oriented
            programming and memory management.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 8 weeks, &nbsp; 3 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $199
          </div>
          <a href="">Enroll Now</a>
        </div>
        <div className="course-card">
          <img src="/Javascript.webp" alt="Course 7 Image" />
          <h2>Course 7: JavaScript for Beginners</h2>
          <p>
            Start your journey with JavaScript, the language of the web. Learn
            syntax, DOM manipulation, and event handling.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 6 weeks, &nbsp; 2 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $149
          </div>
          <a href="">Enroll Now</a>
        </div>
        <div className="course-card">
          <img src="/JAVA.jpg" alt="Course 8 Image" />
          <h2>Course 8: Java Programming</h2>
          <p>
            Master Java programming from basics to advanced topics, including
            OOP, data structures, and multithreading.
          </p>
          <div className="duration">
            <strong>Duration: </strong> 12 weeks, &nbsp; 5 hours/week
            <br />
            <strong>Level: </strong> Beginner&nbsp;,Intermediate &nbsp; &
            Advanced
            <br />
            <strong>Price: </strong> $399
          </div>
          <a href="">Enroll Now</a>
        </div>
      </section>
    </>
  );
}
