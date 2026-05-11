import { useState } from "react";

function Enquiry() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const phonePattern =
  /^[0-9]{10}$/;

  
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  
  const validateField = (name, value) => {

    let error = "";


    if(name === "name"){

      if(value.trim() === ""){
        error = "Name field is required";
      }

    }

    
    if(name === "email"){

      if(!emailPattern.test(value)){
        error = "Invalid Email Address";
      }

    }

    
    if(name === "phone"){

      if(!phonePattern.test(value)){
        error = "Invalid Phone Number";
      }

    }

  
    if(name === "message"){

      if(value.trim() === ""){
        error = "Message is required";
      }

    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error
    }));

    return error === "";

  };

 
  const handleBlur = (e) => {

    validateField(
      e.target.name,
      e.target.value
    );

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    const nameValid =
    validateField("name", formData.name);

    const emailValid =
    validateField("email", formData.email);

    const phoneValid =
    validateField("phone", formData.phone);

    const messageValid =
    validateField("message", formData.message);

    if(
      nameValid &&
      emailValid &&
      phoneValid &&
      messageValid
    ){

      alert("Form Submitted Successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      setErrors({});

    }

  };

  return (

    <div className="container mt-5">

      <h1 className="mb-4">
        Enquiry Form
      </h1>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label className="form-label">
            Full Name
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {
            errors.name &&
            <small className="text-danger">
              {errors.name}
            </small>
          }

        </div>

        <div className="mb-3">

          <label className="form-label">
            Email Address
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {
            errors.email &&
            <small className="text-danger">
              {errors.email}
            </small>
          }

        </div>


        <div className="mb-3">

          <label className="form-label">
            Phone Number
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter your phone number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {
            errors.phone &&
            <small className="text-danger">
              {errors.phone}
            </small>
          }

        </div>

        <div className="mb-3">

          <label className="form-label">
            Message
          </label>

          <textarea
            className="form-control"
            rows="4"
            placeholder="Write your enquiry"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
          ></textarea>

          {
            errors.message &&
            <small className="text-danger">
              {errors.message}
            </small>
          }

        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Submit
        </button>

      </form>

    </div>

  );

}

export default Enquiry;