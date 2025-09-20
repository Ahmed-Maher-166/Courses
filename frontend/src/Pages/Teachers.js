import React, { useState, useEffect } from "react";
import  axios  from 'axios';
import ContactWebsites from '../Components/ContactWebsites';

import "../Css/Teachers.styled.css"
function Teachers() {
 const [Course ,setCourse]= useState([])
  useEffect(() => {
  axios.get(`https://68c965dcceef5a150f64b407.mockapi.io/courses/Teacher`)
    .then((res) => {
      setCourse(res.data);
            console.log(res.data)

    })
    .catch((err) => console.error("error",err));
}, []);
  return (
    <>
    <div className='container'>
       <div className='row justify-content-between'>
         {Course.map((Teachers)=>
            <div key={Teachers.id} className='Teachers col-md-4 col-10 mx-auto my-3'>
                <img loading="lazy" draggable ="false" src={Teachers.imageUrl} className="card-img-top rounded float-start" alt="Photo of Teacher"/>
                <div className='websites'>
                    <ContactWebsites telegram= {Teachers.telegram} phone = {Teachers.phone} facebook = {Teachers.facebook}  />
                </div>
            </div>
        )}
       </div>
    </div>
    </>
  )
}

export default Teachers
