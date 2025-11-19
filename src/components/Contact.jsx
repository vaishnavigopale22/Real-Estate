import React, { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {motion} from 'framer-motion';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "cf11cc3b-6c4c-42ab-979b-0e3d8001edb6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully!");
      event.target.reset();
    } else {
      console.error("Error", data);
      toast.error(data.message || "Something went wrong!");
      setResult("");
    }
  };

  return (
    <motion.div
      initial={{opacity:0, x:-200}}
      transition={{duration:1}}
      whileInView={{opacity:1, x:0}}
      viewport={{once:true}}
      





      id="Contact"
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-gray-50"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-4">
        Contact <span className="underline decoration-blue-400 underline-offset-4 font-light">Us</span>
      </h2>
      <p className="text-gray-600 mb-12 max-w-xl mx-auto">
        Ready to make a move? Let's build your future together.
      </p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto text-gray-600 pt-8">
        <div className="flex flex-wrap gap-4">
          <div className="w-full md:w-1/2 text-left">
            <label className="block mb-2 font-medium">Your Name</label>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4"
              type="text"
              name="Name"
              placeholder="Your Name"
              required
            />
          </div>
          <div className="w-full md:w-1/2 text-left">
            <label className="block mb-2 font-medium">Your Email</label>
            <input
              className="w-full border border-gray-300 rounded py-3 px-4"
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
          </div>
        </div>

        <div className="my-6 text-left">
          <label className="block mb-2 font-medium">Message</label>
          <textarea
            className="w-full border border-gray-300 rounded py-3 px-4 h-48 resize-none"
            name="Message"
            placeholder="Your message"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-12 rounded transition duration-300"
        >
          {result || "Send Message"}
        </button>
      </form>
    </motion.div>
  );
};

export default Contact;
