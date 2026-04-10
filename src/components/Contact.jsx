import {
  faEnvelope,
  faLocation,
  faLocationDot,
  faMailReply,
  faPhone,
  faStopwatch,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Img from "../assets/contact-img.jpg";
import {
  fa11ty,
  faFacebook,
  faFacebookF,
  faInstagram,
  faTiktok,
  faTwitter,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Contact = () => {
  return (
    <div
      className="flex flex-col gap-12 lg:flex-row lg:justify-between items-center"
      id="contact-us"
    >
      <div className="flex flex-col gap-3 lg:w-[80%]" data-aos="fade-right">
        <h3 className="text-4xl font-bold">Contact Us</h3>
        <p className="text-lg text-grey">
          Ready to treat yourself or your guests? Get in touch to pre-order your favorite meal trays or book us for your next big event.
        </p>
        <div className="grid  md:grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faPhone}
              className="text-3xl bg-primary px-2 py-3 rounded-full text-white "
            />
            <div>
              <h3 className="text-2xl font-bold mb-1">Call Phone</h3>
              <p className="text-grey">+234 9028943231</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="text-3xl bg-primary px-2 py-3 rounded-full text-white "
            />
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-3xl bg-primary px-2 py-3 rounded-full text-white "
            />
            <div>
              <h3 className="text-2xl font-bold mb-1">Address</h3>
              <p className="text-grey">
                Alao Akala Rd, Akobo, Ibadan, Nigeria.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faStopwatch}
              className="text-3xl bg-primary px-2 py-3 rounded-full text-white "
            />
            <div>
              <h3 className="text-2xl font-bold mb-1">Working Days</h3>
              <p className="text-grey">Mon - Sat (9am -9pm)</p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-full">
        <img src={Img} alt="" className="w-full h-[420px] object-cover rounded-xl" />
      </div>
    </div>
  );
};

export default Contact;
