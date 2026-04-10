import { icon } from "@fortawesome/fontawesome-svg-core";
import { faArrowsSpin, faMoneyBill } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons/faPhone";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Service1 from '../assets/product10.jpg'
import Service2 from '../assets/cat1.jpg'
import Service3 from '../assets/cat2.jpg'
import Service4 from '../assets/product1.jpg'
import Service5 from '../assets/cat3.jpg'

const Services = () => {
 const ServiceLists = [
  {
    id: 1,
    title: "Luxury Food Trays",
    description: "Perfectly curated breakfast, lunch, and combo trays for birthdays, anniversaries, or self-treats.",
    image: Service1, // Replace with actual image path
    cta: "Pre-order Now"
  },
  {
    id: 2,
    title: "Event Catering",
    description: "Premium 'Party Jollof' and full-course catering services for weddings, burials, and corporate gatherings in Ibadan.",
    image: Service2,
    cta: "Book for Event"
  },
  {
    id: 3,
    title: "Soup & Stew Bowls",
    description: "Freshly prepared large bowls of traditional soups and stews, stocked and ready for your freezer.",
    image: Service3,
    cta: "View Menu"
  },
  {
    id: 4,
    title: "Corporate Lunch Deliveries",
    description: "Reliable meal prep and bulk lunch deliveries for offices and professional teams.",
    image: Service4,
    cta: "Get a Quote"
  },
  {
    id: 5,
    title: "Gift Packages",
    description: "Surprise your loved ones with a combination of delicious food, cakes, and customized gift items.",
    image: Service5,
    cta: "Send a Gift"
  }
];

  return (
    <div id="services">
      <div className="flex flex-col gap-2 text-center mb-12">
        <h1 className="text-3xl font-bold">Our Services</h1>
        <p className="text-grey">Making your purchase seamless with no delay</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ServiceLists.map((service) => {
          return (
            <div className="relative" key={service.id} data-aos="fade-right">
            <img
              src={service.image}
              alt=""
              className="h-[400px] w-full object-cover rounded-xl"
            />
            <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black w-full text-white flex flex-col gap-2 p-4 rounded-b-lg pt-12">
              <h3 className="text-xl font-medium">{service.title}</h3>
              <p className="text-grey">
                {service.description}
              </p>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
