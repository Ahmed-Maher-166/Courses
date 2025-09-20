import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
const Courses = lazy(() => import("./Pages/Courses"));
const ContactUs = lazy(() => import("./Pages/ContactUs"));
const Login = lazy(() => import("./Pages/Login"));
const Register = lazy(() => import("./Pages/Register"));
const RegisterTeacher = lazy(() => import("./Pages/RegisterTeacher"));
const SingleCourse = lazy(() => import("./Pages/SingleCourse"));
const Home = lazy(()=>import('./Pages/Home'));
const Teachers = lazy(()=>import('./Pages/Teachers'));
const Exam = lazy(()=>import('./Pages/Exam'));
const Assignment = lazy(()=>import('./Pages/Assignment'));

// import ContactUs from "./Pages/ContactUs";
// import Login from "./Pages/Login";
// import Register from "./Pages/Register";
// import SingleCourse from "./Pages/SingleCourse";
// import Assignment from "./Pages/Assignment";
// import AddExam from "./Pages/AddExam";
// import Exam from "./Pages/Exam";
function App() {
  return (
          <>
          <Navbar/>
            <Suspense fallback={<p>Loading...</p>}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/Courses" element={<Courses />} />
                    <Route path="/ContactUs" element={<ContactUs />} />
                    <Route path="/Login" element={<Login />} />
                    <Route path="/Register" element={<Register />} />
                    <Route path="/RegisterTeacher" element={<RegisterTeacher />} />
                    <Route path="/SingleCourse/:id" element={<SingleCourse />} />
                    <Route path="/Teachers" element={<Teachers />} />
                    <Route path="/Exam/:id" element={<Exam />} />
                    <Route path="/Assignment/:id" element={<Assignment />} />

                  </Routes>
                </Suspense>
           <Footer/>
          </>
    
  );
}

export default App;
