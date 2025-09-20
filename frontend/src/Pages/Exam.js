import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import  axios  from 'axios';
function Exam() {
    const [Exam, setExam] = useState([]);
  
const formik = useFormik({
        initialValues: {
        answers: ["", "", "", ""]
        },
        onSubmit: (values) => {          
          alert(JSON.stringify(values, null, 2));
        },
      });
     const [timeLeft, setTimeLeft] = useState(180);
     const minutes = Math.floor(timeLeft / 60);
     const seconds = timeLeft % 60;
useEffect(() => {
  if (timeLeft <= 0) {
    formik.handleSubmit();
    return;
  }

  const timer = setInterval(() => {
    setTimeLeft((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [timeLeft, formik]);

useEffect(() => {
  axios
    .get(`https://68cb2b42430c4476c34c2ce0.mockapi.io/Exams`)
    .then((res) => {
      setExam(res.data);
    })
    .catch((err) => console.error("error", err));
}, []);

  return (
      <div className='container'>
              <h2 style={{direction:'rtl'}}> {minutes}:{seconds < 10 ? `0${seconds}` : seconds} </h2>
              <form onSubmit={formik.handleSubmit}>
                    {Exam.map((ques,s)=>(
                      <div className ="">
                      <h3>{ques.Title}</h3>
                      {ques.Answers.map((ans )=>(
                        <div className="form-check">
                          <input className="form-check-input" type="radio"                          
                          name={`answers[${s}]`} value={`${ans}`}
                          id={`Ans${ques.id}`} onChange={formik.handleChange} />
                          <label className="form-check-label" for={`Ans${ques.id}`}>
                          {ans}
                          </label>
                        </div>
                      ))} 
                      </div>
                    ))}
                      <div className='row'>
                        <button type="submit" className=" col-md-1 col-9 btn btn-primary">Submit</button>
                      </div>
              </form>
      </div>
  )
}
export default Exam
