import React from 'react'
import { useFormik } from "formik";
function UploadAssignment() {
      const formik = useFormik({
  initialValues: {
      pdf: null,
    },
    onSubmit: async (values) => {
      const formData = new FormData();
      formData.append("pdf", values.pdf);
        alert("✅ PDF uploaded successfully!" );
    }})
  return (
      <form onSubmit={formik.handleSubmit}>
                    <input type="file"    name="pdf"    accept="application/pdf"    onChange={(event) => {
                        formik.setFieldValue("pdf", event.currentTarget.files[0]);
                      }}
                    />
                    <button  type="submit " className="my-3 col-md-5 col-9 mx-md-2 mx-auto btn btn-primary">Upload PDF</button>
              </form>
  )
}

export default UploadAssignment
