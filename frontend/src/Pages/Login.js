import React from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";
import {  Link ,useNavigate } from "react-router-dom";
import axios from "axios";


function Login() {
  const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
          email: "",
          password:"",
        },
        validationSchema: Yup.object({
          password: Yup.string()
            .required("password is required"),

          email: Yup.string()
           .email("Invalid email format")
            .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Email must end with @gmail.com"),

        }),
      onSubmit: async (values) => {
  try {
    const response = await axios.post(
      "https://student-s-and-techer.vercel.app/auth/login",
      values,
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    localStorage.setItem("token", response.data.token);
    console.log("تم الدخول بنجاح:", response.data);
    alert("done");
    navigate("/"); // ✅ بعد النجاح روح للهوم
  } catch (error) {
    console.error("فشل الدخول:", error.response?.data || error.message);
    alert("Login failed");
  }
}

      });
  return (
    <>
       <div className='d-flex justify-content-center align-items-center ' style={{height:"80vh"}}>
    <div className='container '>
           <h2 className='text-center'>Login</h2>
           <form onSubmit={formik.handleSubmit}>
              <div className='row col-md-5 col-10  mx-auto'>
                   <div className='mt-3'>
                            <div className="form-floating mb-3">
                      <input type="email" name="email"  value={formik.values.email}    onChange={formik.handleChange} className="form-control" id="EmailInput" placeholder="name@example.com"/> 
                    <label htmlFor="EmailInput">Email</label>
                      {formik.errors.email && formik.touched.email && !formik.isValidating ? <p className="text-danger">{formik.errors.email}</p>:null}
                    </div>
                   </div>  
                   <div className='mt-3'>
                      <div className="form-floating mb-3">
                        <input type="password" className="form-control" id="passwordInput" placeholder='password'
                              name="password"  value={formik.values.password} onChange={formik.handleChange}/>
                        <label htmlFor="passwordInput">password</label>
                        {formik.errors.password && formik.touched.password && !formik.isValidating ? <p className="text-danger">{formik.errors.password}</p>: null}
                      </div>
                   </div> 
               
          
              </div>
                     <div className='row col-md-8 col-10  mx-auto '>
                 <button type="submit" className=" col-5 mx-auto btn btn-primary">Login</button>
                 <div className='nav text-center mt-2 col-12 col-md-9 mx-auto'>           
                  <h5 className="nav-item d-flex">
               <span className="text-dark  gap-2">
  Dont have an account?   
  <span>
    <Link className="nav-link d-inline p-0" to="/Register"> Register As Student</Link>
  </span>
  <span>
    <Link className="nav-link d-inline p-0" to="/RegisterTeacher"> Register As Teacher</Link>
  </span>
</span>

                  </h5>
                 </div>
              </div>
          </form>
    </div>
     </div>
    </>
 
  )
}

export default Login
