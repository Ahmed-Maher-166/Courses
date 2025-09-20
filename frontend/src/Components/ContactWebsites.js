import React from 'react'
import { FaWhatsapp , FaTelegram  } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";

function ContactWebsites(props ) {
  const handlePhone = (phoneNumber) => {
  if (phoneNumber) {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  } else {
    alert("Phone number is missing!");
  }
};

const handleTelegram = (telegramLink) => {
  if (telegramLink) {
    window.open(telegramLink, "_blank");
  } else {
    alert("Telegram link is missing!");
  }
};

const handleFacebook = (facebookLink) => {
  if (facebookLink) {
    window.open(facebookLink, "_blank");
  } else {
    alert("Facebook link is missing!");
  }
};

  return (
    <div className=' row justify-content-between'> 
           <button   className="col-md-3 text-center ms-2 btn btn-success  " onClick={() => (handlePhone(props.phone))}>
              <FaWhatsapp className='social-btn' />
            </button>
           <button   className="col-md-3 text-center ms-2 btn btn-primary  " onClick={() => handleFacebook(props.facebook)}>
              <CiFacebook className='social-btn' />
           </button>
           <button   className="col-md-3 text-center ms-2 btn btn-info  " onClick={() => handleTelegram(props.telegram)}>
              <FaTelegram  className='social-btn' />
           </button>
    </div>
  )
}

export default ContactWebsites
