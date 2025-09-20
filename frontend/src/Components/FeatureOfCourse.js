import React from 'react'
import {  Link } from "react-router-dom";

function FeatureOfCourse(props) {
  return (
    <div>
         <div className="accordion accordion-flush" id="accordionAssignment">
            {(Array.isArray(props.data) ? props.data : []).map((Lesson,index) => (
              <div key={index+1} className="accordion-item">
                <h2 className="accordion-header" id={`flush-heading${index+1}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#flush-collapse${index+1}`}
                    aria-expanded="false"
                    aria-controls={`flush-collapse${index+1}`}
                  >
                    Week {index+1}
                  </button>
                </h2>
                <div
                  id={`flush-collapse${index+1}`}
                  className="accordion-collapse collapse"
                  aria-labelledby={`flush-heading${index+1}`}
                  data-bs-parent="#accordionAssignment"
                >
                  <div className="accordion-body">
                    <Link className="nav-link" to={`/${props.title}/${index+1}`}>
                      Go to {Lesson} 
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            </div>
    </div>
  )
}

export default FeatureOfCourse
