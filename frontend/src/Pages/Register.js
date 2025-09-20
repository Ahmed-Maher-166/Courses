import React from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import {   useNavigate } from "react-router-dom";


function Register() {
    const navigate = useNavigate();
  
       const formik = useFormik({
        initialValues: {
           email: "",
          password:"",
          name: "",
          whatsappNumber: "",
          whatsappNumberParents:"",
        },
        validationSchema: Yup.object({
          name: Yup.string()
            .matches(/^[a-zA-Z\u0600-\u06FF\s]+$/, "Name must contain only letters")
            .required("Name is required"),
          password:Yup.string()
              .required("Password is required"),
          email: Yup.string()
            .email("Invalid email format")
            .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Email must end with @gmail.com"),
          whatsappNumber: Yup.string()
            .matches(/^[0-9]{10}$/, "Phone must be 10 digits without start with 0")
            .required("whatsappNumber is required"),
          whatsappNumberParents: Yup.string()
            .matches(/^[0-9]{10}$/, "Phone must be 10 digits without start with 0")
            .required("whatsappNumber is required"),

        }),
        onSubmit:   (values) => {
axios.post('https://student-s-and-techer.vercel.app/auth/register/student',values,{
        headers: { 'Content-Type': 'application/json' }
      })
.then(response => {
  console.log('تم التسجيل بنجاح:', response.data);
  alert("done");
        navigate("/Login");

})
.catch((error) => {
  console.error(
    'Error during registration:',
    error.response ? error.response.data : error.message
  );
});

  
  

},
      });
  return (
    <>
      <div className='d-flex justify-content-center align-items-center' >
    <div className='container'>
        <h2 className='text-center'>Register</h2>
        <form onSubmit={formik.handleSubmit}>
              <div className=' col-md-5 col-10 my-3 mx-auto'>
                  <div className='mt-3'>
                      <div className="form-floating mb-3">
                        <input type="text" className="form-control" id="nameInput" placeholder='Ahmed Maher'
                              name="name"  value={formik.values.name} onChange={formik.handleChange}/>
                        <label htmlFor="nameInput">name</label>
                          {formik.errors.name && formik.touched.name && !formik.isValidating ? <p className="text-danger">{formik.errors.name}</p>:null}                    
                   </div>   
                                     <div className='mt-3'>
                      <div className="form-floating mb-3">
                        <input type="password" className="form-control" id="passwordInput" placeholder='password'
                              name="password"  value={formik.values.password} onChange={formik.handleChange}/>
                        <label htmlFor="passwordInput">password</label>
                          {formik.errors.password && formik.touched.password && !formik.isValidating ? <p className="text-danger">{formik.errors.password}</p>:null}                     
                      </div>
                   </div> 
                   <div className='mt-3'>
                            <div className="form-floating mb-3">
                      <input type="email" name="email"  value={formik.values.email}    onChange={formik.handleChange} className="form-control" id="EmailInput" placeholder="name@example.com"/> 
                    <label htmlFor="EmailInput">Email</label>
                          {formik.errors.email && formik.touched.email && !formik.isValidating ? <p className="text-danger">{formik.errors.email}</p>:null}             
                                   </div>
                    </div>
                   </div>  
                   <div className='mt-3'>
                      <div className="form-floating mb-3">
                        <input type="number" className="form-control" id="whatsappNumberInput" placeholder='123456'
                              name="whatsappNumber"  value={formik.values.whatsappNumber} onChange={formik.handleChange}/>
                        <label htmlFor="whatsappNumberInput">whatsappNumber</label>
                          {formik.errors.whatsappNumber && formik.touched.whatsappNumber && !formik.isValidating ? <p className="text-danger">{formik.errors.whatsappNumber}</p>:null}              
                      </div>
                   </div>
                   <div className='mt-3'>
                      <div className="form-floating mb-3">
                        <input type="number" className="form-control" id="mobileNumberParentsInput" placeholder='123456'
                              name="mobileNumberParents"  value={formik.values.mobileNumberParents} onChange={formik.handleChange}/>
                        <label htmlFor="mobileNumberParentsInput">mobileNumberParents</label>
                        {(formik.touched.mobileNumberParents || formik.submitCount > 0) && formik.errors.mobileNumberParents ? <p className="text-danger">{formik.errors.mobileNumberParents}</p>: null}
                      </div>
                   </div>

                  <div className='row'>
                    <button type="submit"   className=" col-10 mx-auto btn btn-primary">Register</button>
                  </div>
                  <div>
                      
                   </div>    
            
              </div>
          
          </form>
      </div>
    </div>
    </>

  )
}

export default Register
