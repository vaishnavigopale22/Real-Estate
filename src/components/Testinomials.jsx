import React from 'react';
import { assets, testimonialsData } from '../assets/assets';
import {motion} from 'framer-motion'
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-gray-50 px-4">
      <motion.div
      initial={{opacity:0, x:200}}
      transition={{duration:1}}
      whileInView={{opacity:1, x:0}}
      viewport={{once:true}}
      
      
      className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-4">
          Customer <span className="underline decoration-blue-400 underline-offset-4 font-light">Testimonials</span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          Real stories from those who found success with Us
        </p>

          
        <div className="flex justify-center items-center space-x-6 flex-nowrap overflow-x-auto scrollbar-hide">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 w-80 text-center border hover:shadow-xl transition duration-300 flex-shrink-0"
            >
              <img
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                src={testimonial.image}
                alt={testimonial.alt}
              />
              <h3 className="text-lg font-semibold text-blue-800">{testimonial.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{testimonial.title}</p>

              <div className="flex justify-center mb-3">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <img
                    key={i}
                    src={assets.star_icon}
                    alt="star"
                    className="w-5 h-5"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
