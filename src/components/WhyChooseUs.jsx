import { icon } from "@fortawesome/fontawesome-svg-core";
import { faArrowsSpin, faMoneyBill } from "@fortawesome/free-solid-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons/faPhone";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { 
  faUtensils, 
  faGem, 
  faTruckFast, 
  faLeaf, 
  faCrown 
} from '@fortawesome/free-solid-svg-icons';

const WhyChooseUs = () => {
  const ServiceLists = [
  {
    id: 1,
    icon: faUtensils,
    title: "Authentic Party Jollof",
    description: "The legendary smoky taste of Ibadan's finest party jollof, prepared with secret traditional recipes."
  },
  {
    id: 2,
    icon: faGem,
    title: "Luxury Presentation",
    description: "Every food tray is a masterpiece. We blend premium aesthetics with mouth-watering flavors for your special moments."
  },
  {
    id: 3,
    icon: faTruckFast,
    title: "Timely Delivery",
    description: "Based in Akobo, we understand Ibadan's roads. We ensure your meals arrive hot and exactly when promised."
  },
  {
    id: 4,
    icon: faLeaf,
    title: "Market-Fresh Ingredients",
    description: "No preservatives. We source fresh local ingredients daily to ensure every soup bowl tastes like a home-cooked meal."
  },
  {
    id: 5,
    icon: faCrown,
    title: "Premium Catering",
    description: "The preferred choice for Ibadan’s elite. We bring class and professionalism to every event we cater."
  }
];

  return (
    <div>
      <div className="flex flex-col gap-2 text-center mb-12">
        <h1 className="text-3xl font-bold">Why Choose Us</h1>
        <p className="text-grey">Making your purchase seamless with no delay</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" id="services">
        {ServiceLists.map((service) => {
          return (
            <div
              className="bg-white transition duration-400 hover:bg-light rounded-xl p-6 flex flex-col  gap-4"
              key={service.id}
              data-aos="fade-right"
            >
              <FontAwesomeIcon
                className="text-3xl bg-primary px-2 py-3 text-white w-fit rounded-full border border-primary "
                icon={service.icon}
              />
              <h2 className="text-2xl font-bold">{service.title}</h2>
              <p className="text-grey">{service.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WhyChooseUs;
