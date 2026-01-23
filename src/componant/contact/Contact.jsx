import React, { useState } from "react";
import { Button, Input, Textarea } from "@material-tailwind/react";
import { FaLinkedin, FaGithub, FaWhatsapp, FaFacebook } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div id="contact">
      <div className="flex flex-col justify-center items-center w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-8">
        <div className="text-center mb-12">
          <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 text-brown-900">
            Contact Me
          </h1>

          <p className="text-brown-700 max-w-2xl mx-auto text-lg leading-relaxed">
            Let's work together! I'm always open to discussing new opportunities
            and creative projects.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row justify-around gap-5">
          <div className="flex flex-col gap-5">
            <div className="rounded-xl shadow-lg bg-brown-200/50 text-brown-900 p-10 text-center font-bold flex flex-col gap-5 ">
              <p className=" text-2xl">Mobile</p>
              <p>+20 1023447878</p>
            </div>
            <div className="rounded-xl shadow-lg bg-brown-200/50 text-brown-900 p-10 text-center font-bold flex flex-col gap-5 ">
              <p className="text-2xl">Email</p>
              <p>janasobih469@gmail.com</p>
            </div>
            <div className="rounded-xl shadow-lg bg-brown-200/50 text-brown-900 p-10 text-center font-bold flex flex-col gap-5 ">
              <p className=" text-2xl">Location</p>
              <p>6th October, Giza, Egypt</p>
            </div>
          </div>

          <div className="bg-brown-200/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg w-[100%] md:w-fit">
            <h3 className="text-2xl font-bold text-brown-900 mb-6">
              Send Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-white/80"
                  color="brown"
                />
                <Input
                  label="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-white/80"
                  color="brown"
                />
              </div>

              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="bg-white/80"
                color="brown"
              />

              <Textarea
                label="Your Message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="bg-white/80"
                color="brown"
              />

              <Button
                type="submit"
                className="w-full bg-brown-700 hover:bg-brown-800 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-white text-lg"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap">
          <a
            target="blank"
            href="https://www.linkedin.com/in/jana-sobih/"
            className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaLinkedin className="text-xl sm:text-2xl" />
          </a>
          <a
            target="blank"
            href="https://github.com/janasobih"
            className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaGithub className="text-xl sm:text-2xl" />
          </a>
          <a
            target="blank"
            href="#"
            className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <MdEmail className="text-xl sm:text-2xl" />
          </a>
          <a
            target="blank"
            href="https://wa.me/201023447878"
            className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaWhatsapp className="text-xl sm:text-2xl" />
          </a>
          <a
            target="blank"
            href="#"
            className="p-3 sm:p-4 bg-brown-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-brown-700 hover:text-brown-800"
          >
            <FaFacebook className="text-xl sm:text-2xl" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
