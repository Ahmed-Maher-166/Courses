import React from 'react'
import PdfViewerEfficient from '../Components/PdfViewerEfficient'
import UploadAssignment from '../Components/UploadAssignment'
function Assignment() {
 

      return (
    <div className='container text-center'>
      <h2>Assignment</h2>
      <div className='row justify-content-between'>
        <h5 className='col-md-5 col-5'>Teacher:<span>Name</span></h5>  
        <h5 className='col-md-5 col-5'>Grade:<span>Grade</span></h5>  
        <h5 className='col-md-5 col-5'>Deadline:<span>Deadline</span></h5>  
      </div>      
      <div className='my-3'>
        <PdfViewerEfficient  />
      </div>
      <div className='my-3 col-md-3 col-10 mx-auto mx-auto'>
            <h2>Submit solution</h2>
            <UploadAssignment/>
          </div>
      <div className='my-3'>
         <h2>Submission status</h2>
         <p>No Submited</p>
      </div>
    </div>
  )
}

export default Assignment
