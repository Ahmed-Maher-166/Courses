import React, { useState, useEffect } from "react";
import Marquee from "react-fast-marquee";
import {  Link } from "react-router-dom";
import  axios  from 'axios';

function CourseswithMarquee() {
    const [courses, setCourses] = useState([]);
    useEffect(() => {
    axios.get("https://68c965dcceef5a150f64b407.mockapi.io/courses/Courses")
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  return (
<div className='container-fluid'>
  <div className='d-none d-md-block'>
    <Marquee speed={500} gradient={false} pauseOnHover={true}>
      {courses.map((course) => (
        <div key={course.id} className="card mx-4" style={{ minWidth: "300px" }}>
          <img 
            loading="lazy" 
            draggable="false" 
            src={course.img} 
            className="card-img-top img-fluid pt-3" 
            alt="course photo"
            style={{ maxHeight: "250px", objectFit: "cover" }}
          />
          <div className="card-body" style={{height:'100%',display:'flex' , flexDirection:'column' , justifyContent:'space-between'}}>
            <h4 className="card-title">{course.title}</h4>
            <h5>{course.teacher}</h5>
            <h5>{course.year}</h5>
                      <Link 
                        to={`/SingleCourse/${course.id}`} 
                        className="btn btn-primary col-12 col-md-7"
                      >
                        View Details
                      </Link>


          </div>
        </div>
      ))}
    </Marquee>
  </div>
</div>


  )
}

export default CourseswithMarquee
