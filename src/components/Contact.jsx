import { FaLocationDot, FaPhone, FaYahoo } from "react-icons/fa6";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import React, { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function Contact() {
  const [state, handleSubmit] = useForm("xkgkeyee");
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef(null);
  useEffect(() => {
    if (!state.succeeded) return;

    if (formRef.current) {
      formRef.current.reset();
    }

    setShowSuccess(true);
    const timer = setTimeout(() => setShowSuccess(false), 5000);

    return () => clearTimeout(timer);
  }, [state.succeeded]);

  const touch = [
    {
      id: 1,
      title: "Location",
      image: <FaLocationDot />,
      description: "Barcelona, Spain.",
    },
    {
      id: 2,
      title: "Phone",
      image: <FaPhone />,
      description: "+34610041790",
    },
    {
      id: 3,
      title: "Mail",
      image: <FaYahoo />,
      description: "youssef.benosman@yahoo.com",
    },
  ];

  

  return (
    <section
      id="contact"
      className="flex flex-col justify-center bg-gray-50 dark:bg-gray-800 gap-6 items-center text-center px-4 py-6" style={{fontFamily: "Merriweather Sans"}}
    >
      <div className="max-w-2xl">
        <h3
          className="font-bold text-blue-500 dark:text-blue-400 text-2xl mb-4 "
          style={{fontFamily: "Libre Baskerville"}}
        >
          Contact Me
        </h3>
        <p className="text-gray-700 dark:text-gray-300">
          Have an opportunity in mind or just want to connect? Feel free to reach out to me. I’m always open to discussing different opportunities.
        </p>
      </div>

      {/* contact card section 🥱🥱 */}
      <div className=" flex flex-col md:flex-row w-full gap-5">
        <div className="flex flex-col md:flex-row  gap-5 justify-center mx-auto max-w-6xl">
          {touch.map((touched) => (
            <div
              key={touched.id}
              className="flex flex-col gap-3 items-center text-center bg-gray-50 dark:bg-gray-700 border rounded-xl border-blue-500 dark:border-blue-400 px-5 py-2 shadow-xl text-gray-700 dark:text-gray-300 hover:shadow-blue-200 dark:hover:shadow-blue-900 hover:-translate-2.5 transition-all duration-300"
            >
              <div className="bg-blue-200 dark:bg-blue-800 text-blue-500 dark:text-blue-300 p-4 rounded-xl">
                {touched.image}
              </div>
              <h4
                className="text-xl text-blue-500 dark:text-blue-400"
                style={{fontFamily: "Merriweather Sans"}}
              >
                {touched.title}
              </h4>
              <p>{touched.description}</p>
            </div>
          ))}

          <div className="flex flex-col gap-6 justify-center items-start px-6 py-2 border rounded-2xl shadow-xl hover:shadow-blue-400 dark:hover:shadow-blue-900 transition-all duration-300  border-blue-500 dark:border-blue-400 bg-white dark:bg-gray-700">
            <h2
              className="font-bold text-xl text-blue-500 dark:text-blue-400"
              style={{fontFamily: "Merriweather Sans"}}
            >
              Follow me
            </h2>
            <div className="flex justify-center items-center text-blue-400 text-2xl gap-5">
              <a
                href="https://www.linkedin.com/in/youssef-ben-osman-b1130a253/"
                className=" text-3xl text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-300"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/Youssef1908"
                className=" text-3xl text-black dark:text-gray-300 hover:text-gray-700 dark:hover:text-white transition-colors duration-300"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
