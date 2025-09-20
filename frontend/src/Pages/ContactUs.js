import React from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";
import  axios from 'axios';

function ContactUs() {
    const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      mobileNumber: "",
      Subject:"",
      Year:"",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .matches(/^[a-zA-Z\s]+$/, "Name must contain only letters")
        .required("Name is required"),
      email: Yup.string()
        .email("Invalid email format")
        .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "Email must end with @gmail.com"),
      mobileNumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits without start with 0")
        .required("mobileNumber is required"),
        Subject:Yup.string()
        .required("Subject is required"),
    }),
    onSubmit: (values) => {
     axios.post("https://jsonplaceholder.typicode.com/posts",values,{   headers: { 'Content-Type': 'application/json'}})
      .then(response => {
            alert("done");
      })
    },
  });
  return (
    <>

     <div className='container'>
        <h2 className='text-center my-5'>Get in touch with us anytime </h2>
        <form onSubmit={formik.handleSubmit}>
              <div className='row justify-content-between'>
                  <div className='col-md-5 col-10 mx-md-0 mx-auto'>
                      <div className="form-floating mb-3">
                        <input type="text" className="form-control" id="NameInput" placeholder="name@example.com"
                              name="name"  value={formik.values.name} onChange={formik.handleChange}/>
                        <label htmlFor="NameInput">Name</label>
                          {formik.errors.name && formik.touched.name && !formik.isValidating ? <p className="text-danger">{formik.errors.name}</p>:null}                    
                      </div>
                    </div>    
                  <div className='col-md-5 col-10 mx-md-0 mx-auto'>
                  <label hidden for="countrySelect" class="form-label">اختر الدولة</label>

                      <select className="form-select form-select-lg mb-3"
                      name="Year" value={formik.values.Year}    onChange={formik.handleChange}  >
                        <option value="">Choose your year</option>
                        <option value="1">الصف الأول الإعدادي</option>
                        <option value="2">الصف الثاني  الإعدادي</option>
                        <option value="3">الصف الثالث الإعدادي</option>
                      </select>
                  </div>        
              </div>
              <div className='row justify-content-between'>
                <div className='col-md-5 col-10 mx-md-0 mx-auto'>
                    <div className="form-floating mb-3">
                      <input type="email" name="email"  value={formik.values.email}    onChange={formik.handleChange} className="form-control" id="EmailInput" placeholder="name@example.com"/> 
                    <label htmlFor="EmailInput">Email</label>
                          {formik.errors.email && formik.touched.email && !formik.isValidating ? <p className="text-danger">{formik.errors.email}</p>:null}                    
                    </div>
                </div>
                <div className='col-md-5 col-10 mx-md-0 mx-auto'>
                    <div className="form-floating mb-3">
                      <input name="mobileNumber"  onBlur={formik.handleBlur}  type="number" value={formik.values.mobileNumber}    onChange={formik.handleChange}  className="form-control" id="MobileInput" placeholder="name@example.com"/>
                      <label htmlFor="MobileInput">Mobile Phone</label>
                          {formik.errors.mobileNumber && formik.touched.mobileNumber && !formik.isValidating ? <p className="text-danger">{formik.errors.mobileNumber}</p>:null}                    
                    </div>  
                </div>

                      
              </div>
              <div className="col-md-12 col-10 mx-auto mb-3">
                <label htmlFor="SubjectTextarea1" className="form-label">Subject</label>
                <textarea className="form-control" name="Subject"  onBlur={formik.handleBlur}  value={formik.values.Subject}    onChange={formik.handleChange}  id="SubjectTextarea1" rows="3"></textarea>
                          {formik.errors.Subject && formik.touched.Subject && !formik.isValidating ? <p className="text-danger">{formik.errors.Subject}</p>:null}                    
              </div>
              <div className='row'>
              <button type="submit" className=" col-md-1 col-9 mx-md-2 mx-auto btn btn-primary">Submit</button>
              </div>

        </form>
     </div>
    </>
  )
}

export default ContactUs
