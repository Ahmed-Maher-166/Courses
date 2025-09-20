import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import  axios  from 'axios';

import FeatureOfCourse from '../Components/FeatureOfCourse';
function SingleCourse() {
  const {id} = useParams();
  const [Course ,setCourse]= useState([])
  const [activeTab ,setActiveTab] = useState("Lectures")

  useEffect(() => {
  axios.get(`https://68c965dcceef5a150f64b407.mockapi.io/courses/Courses`)
    .then((res) => {
      const single = res.data.find((item) => item.id == String(id)); 
      setCourse(single);
    })
    .catch((err) => console.error("error",err));
}, []);
  return (
    <div className='container' >
      <div className='row '>
         {
                <div key={Course.id}  className="card my-3 p-0  col-md-6 col-11 ">
                  <div className="row g-0 ">
                      <div className="col-md-6 ">
                      <img loading="lazy"  draggable ="false" src={Course.img} className="img-fluid" alt="Course image"/>
                      </div>
                      <div className="col-md-6">
                      <div className="card-body" >
                          <h3 className="card-title">{Course.title}</h3>
                          <h4 className="card-text ">{Course.year}</h4>
                          <h4 className="card-text">{Course.teacher}</h4>
                          <h4 className="card-text">{Course.Subject}</h4>
                          <h4 className="card-text">price:{Course.price}</h4>
      
                      </div>
                      </div>
                  </div>
                </div>
    
         }
      </div>
       <div className='row justify-content-between col-md-8 col-11 mx-auto'>
            <button className={`col-md-3 col-10 mx-md-0 mx-auto btn ${activeTab === "Lectures" ? "btn-primary" : "btn-outline-primary"}`}
          onMouseEnter={() => setActiveTab("Lectures")} type="button" >
              Lectures
            </button>
            <button className={`col-md-3 col-10 mx-md-0 mx-auto btn ${activeTab === "Assignment" ? "btn-primary" : "btn-outline-primary"}`}
              onMouseEnter={() => setActiveTab("Assignment")} type="button">    
                Assignment
            </button>
            <button className={`col-md-3 col-10 mx-md-0 mx-auto btn ${activeTab === "Exams" ? "btn-primary" : "btn-outline-primary"}`}
              onMouseEnter={() => setActiveTab("Exams")} type="button" >
                  Exams
            </button>
        
      </div>
 
        {activeTab === "Lectures" && <FeatureOfCourse data={Course.lessons} title = "Lectures"/>}
        {activeTab === "Exams" && <FeatureOfCourse data={Course.exams} title = "Exam"/>}
        {activeTab === "Assignment" && <FeatureOfCourse data={Course.assignments} title = "Assignment"/>}

      </div>
  )
}

export default SingleCourse
