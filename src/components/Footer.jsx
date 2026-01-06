import {
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaYahoo,
} from "react-icons/fa6";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <section className="bg-gray-900 dark:bg-gray-950 text-gray-100 flex flex-col justify-center items-center " style={{fontFamily: "Merriweather Sans"}}>
      <div className="grid grid-cols-1 md:grid-cols-3  justify-center items-center px-3 py-6  gap-3">
        {/* Quick Links */}
        <div className="flex flex-col gap-2 flex-1">
          <h2 className="flex items-center gap-2font-bold text-gray-50 text-2xl mb-4" style={{fontFamily: "Libre Baskerville"}}>
            Youssef Ben Osman
          </h2>
          <p>
            Driving Impact with a combination of technical and analytical skills.
          </p>
          <div className="flex flex-col gap-3 text-2xl">
            <FaLinkedin className="hover:text-blue-400" />
            <FaGithub className="hover:text-blue-400" />
            <FaWhatsapp className="hover:text-blue-400" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2 flex-1">
          <h2 className="font-bold text-blue-500 text-2xl mb-4 " style={{fontFamily: "Libre Baskerville"}}>Quick Links</h2>
          <div className="flex flex-col justify-start gap-3">
            <a className="hover:text-blue-400" href="#hero">Home</a>
            <a className="hover:text-blue-400" href="#about">About</a>
            <a className="hover:text-blue-400" href="#projects">Projects</a>
            <a className="hover:text-blue-400" href="#contact">Contact</a>
          </div>
        </div>

        <div className="flex flex-col gap-2 flex-1">
          <h2 className="font-bold text-blue-500 text-2xl mb-4 " style={{fontFamily: "Libre Baskerville"}}>Contact Info</h2>
          <div className="flex flex-col gap-2 justify-start">
            <p className="flex justify-start items-center hover:text-blue-500 transition-all duration-300 text-white gap-3">
              <FaLocationDot /> Barcelona, Spain
            </p>
            <p className="flex justify-start items-center hover:text-blue-500 transition-all duration-300 text-white gap-3">
              <FaYahoo />{" "}
              <a href="mailto:youssef.benosman@yahoo.com">youssef.benosman</a>
            </p>
            <p className="flex justify-start items-center hover:text-blue-500 transition-all duration-300 text-white gap-3">
              <FaPhone />
              <a href="tel:+34610041790">Call Me</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
