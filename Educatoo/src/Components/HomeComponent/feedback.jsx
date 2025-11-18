import React from "react";
import "./feedback.css";




export default function Feedback() {
  return (
    <>
      <section className="feedback">
        <div className="second-title">
          <div className="second-titleNm">How They React!</div>
        </div>
        <div className="container3">
          <div className="card">
            <div className="card-content">
              <div className="profile"><img src="/quotation mark.svg" alt="Icon" /></div>
              <div className="card-discription">
                Educatoo has revolutionized my coding journey by breaking down intricate web development concepts into
                digestible modules. The interactive projects and real-time feedback have not only sharpened my skills in
                HTML, CSS, and JavaScript but also instilled a passion for creating user-centric digital experiences.
              </div>
              <div className="card-title">
                <h4>Martain Sin</h4> Software Engineer
              </div>
              <div></div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="profile"><img src="/quotation mark.svg" alt="Icon" /></div>
              <div className="card-discription">
                Through Educatoo's comprehensive courses on algorithms and data modeling, I've gained the tools to tackle
                complex datasets with confidence. The platform's emphasis on practical applications and collaborative
                learning has accelerated my career, enabling me to innovate in AI-driven solutions.
              </div>
              <div className="card-title">
                <h4>Jhon</h4> Data Scientist
              </div>
              <div></div>
            </div>
          </div>

          <div className="card">
            <div className="card-content">
              <div className="profile"><img src="/quotation mark.svg" alt="Icon" /></div>
              <div className="card-discription">
                Educatoo creates an inspiring learning environment where students thrive through interactive, hands-on
                teaching methods. Our platform simplifies complex topics, fosters creativity, and emphasizes personalized
                growth, making education feel rewarding, empowering, and truly transformative for every learner.
              </div>
              <div className="card-title">
                <h4>Dileep Kumar</h4>Student
              </div>
            </div>
          </div>
        </div>
      </section>



    </>
  )

}




