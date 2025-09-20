import React, { useState, useEffect, useMemo } from "react";
import  axios  from 'axios';
import {  Link } from "react-router-dom";


function Courses() {
  const [filter, setFilter] = useState("All");
  const [courses, setCourses] = useState([]);
  useEffect(() => {
  axios.get("https://68c965dcceef5a150f64b407.mockapi.io/courses/Courses")
    .then((res) => {
      setCourses(res.data);
    })
    .catch((err) => console.error(err));
}, []);


  const filteredCourses = useMemo(() => {
    if (filter === "All") return courses;
    return courses.filter((course) => course.Subject === filter);
  }, [filter, courses]);




  return (
    <>

     <div className='container'>
       <div className='row justify-content-between col-md-8 col-11 mx-auto'>
        <button style={{width:'fit-content'}} onClick={() => setFilter('All') } type="button" className="btn btn-primary m-md-3 m-2 mx-auto  col-11 mx-auto ">كل المواد</button>
        <button style={{width:'fit-content'}} onClick={() => setFilter('Math')} type="button" className="btn btn-primary m-md-3 m-2 mx-auto  col-11 mx-auto ">رياضيات</button>
        <button style={{width:'fit-content'}} onClick={() => setFilter('English')} type="button" className="btn btn-primary m-md-3 m-2 mx-auto  col-11 mx-auto">انجليزي </button>
        <button style={{width:'fit-content'}} onClick={() => setFilter('Science')} type="button" className="btn btn-primary m-md-3 m-2 mx-auto  col-11 mx-auto">علوم</button>
      </div> 
  <div className='container '>
           <div className='row justify-content-between'>
          {filteredCourses.map((course) => (
            <div key={course.id} className="card col-md-3 p-0 col-10 m-md-3 m-2 mx-auto ">
              <img   loading="lazy" draggable="false" src={course.img} className="card-img-top w-100 pt-3 " alt="course photo"/>
              <div className="card-body" style={{height:'100%',display:'flex' , flexDirection:'column' , justifyContent:'space-between'}}>
                <h4 className="card-title">{course.title}</h4>
                <h5>{course.teacher}</h5>
                <h5>{course.year}</h5>
                <h5>price:{course.price}</h5>
                  <Link className="btn btn-primary col-12 col-md-7" to={`/SingleCourse/${course.id}`}>View Details</Link>
              </div>
            </div>
          ))}
          </div>
      </div>    
      
      
       </div>
    </>
  )
}



export default Courses
