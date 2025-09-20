import React, { useState, useEffect, useMemo } from "react";
import  axios  from 'axios';
import { FaChartLine, FaFileAlt, FaEdit } from "react-icons/fa";
import { FaPlay } from "react-icons/fa6";
import "../Css/Home.styled.css"
import Courses from './../Components/CourseswithMarquee';
import {  Link } from "react-router-dom";

function Home() {
    const [courses, setCourses] = useState([]);
  useEffect(() => {
  axios.get("https://68cb2b42430c4476c34c2ce0.mockapi.io/SpecificCourses")
    .then((res) => {
      setCourses(res.data);
    })
    .catch((err) => console.error(err));
}, []);
  return (
    <>
       <div className='container'>
        <div className='row bg-light py-3'>
            <div className='col-md-7'>
                      <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-inner">
                          <div className="carousel-item  active">
                            <img loading='lazy' src="https://i.ibb.co/ZzX7Yh0g/English-Gemini.png" className="d-block w-100 carousel-img" alt="Math photo"/>
                          </div>
                          <div className="carousel-item ">
                            <img loading='lazy' src="https://i.ibb.co/pBdZXTYD/Math-Gemini.png" className="d-block w-100 carousel-img" alt="Science photo"/>
                          </div>
                          <div className="carousel-item ">
                            <img loading='lazy' src="https://i.ibb.co/Q79TJ0Sv/Science-Gemini.png" className="d-block w-100 carousel-img" alt="English photo"/>
                          </div>
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                          <span className="visually-hidden">Previous</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                          <span className="carousel-control-next-icon" aria-hidden="true"></span>
                          <span className="visually-hidden">Next</span>
                        </button>
                      </div>
             </div>
              <div className='mt-md-0 mt-3 ms-md-5 ms-2 col-11 col-md-4 ps-md-5 ps-2 mx-md-0 mx-auto'>
             <h1>Welcome to your education platform</h1>
             <h5 className='py-3'>Choose your teacher and start learning</h5>
                <Link 
                                to={`/Courses`} 
                                className="btn btn-primary col-12 col-md-7"
                              >
                                View Details
                              </Link>
             </div>
        </div> 
       </div>
       <div className='container my-3'>
               <h2>Courses</h2>
       </div>
       <div>
            <Courses />

       </div>
    <div className='container d-flex d-md-none '>
           <div className=' row justify-content-between'>
          {courses.map((course) => (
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
       <div className='container my-3'>
               <h2>Features</h2>
       </div>
       <div className='container my-3'>
          <div className='row Features justify-content-between '>
            <div className="card text-center col-md-3 col-10">
              <div className='py-3'>
                <FaPlay style={{fontSize:"50px"}} />
              </div>
              <div className="card-body">
                <h4 className="card-title">Watch video</h4>
                <p>Students can watch the video whenever they want.</p>
              </div>
            </div>
            <div className="card text-center col-md-3 col-10">
              <div className=' py-3'>
                <FaFileAlt style={{fontSize:"50px"}} />
              </div>
              <div className="card-body">
                <h4 className="card-title">Upload assignments</h4>
                <p>Students can upload their assignments and teachers can check them.</p>
              </div>
            </div>
            <div className="card text-center col-md-3 col-10">
              <div className=' py-3'>
               <FaEdit style={{fontSize:"50px"}} />
              </div>
              <div className="card-body">
                <h4 className="card-title">Take Exams</h4>
                <p>Students can take exams and teachers can check their results.</p>
              </div>
            </div>  
           <div className="card text-center col-md-3 col-10">
              <div className=' py-3'>
                 <FaChartLine style={{fontSize:"50px"}} />
              </div>
              <div className="card-body">
                <h4 className="card-title">Track progress</h4>
                <p>Both students and teachers can track progress in exams and assignments.</p>
              </div>
            </div>
          </div>
       </div>
    </>

  )
}

export default Home
