import React from 'react';
import { FaHtml5, FaCss3, FaReact } from "react-icons/fa";
import { IoLogoJavascript} from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaSalesforce, FaNpm } from "react-icons/fa6";
import { SiVite } from "react-icons/si";
import { TbTableColumn, TbBrandMysql } from "react-icons/tb";
import { IoIosGlobe } from "react-icons/io";
import { LuBrain } from "react-icons/lu";
import { BsFileBarGraph } from "react-icons/bs";
import { BiLogoFlask } from "react-icons/bi";


export default function About() {
    return (
        <>
            <section className="flex flex-col justify-center  items-center text-center px-4 py-6 bg-white dark:bg-gray-800" style={{fontFamily: "Merriweather Sans"}}>
                <div>
                    <h2 id="about" className="text-4xl text-blue-500 dark:text-blue-400 mb-5" style={{fontFamily: "Libre Baskerville"}}>About Me</h2>
                    <p className="text-gray-700 dark:text-gray-300" style={{fontFamily: "Libre Baskerville"}}>I’m a data-driven professional with a background in computer science, focused on analytics, business intelligence, and CRM systems to support better decision-making.</p>
                </div>

                {/* skills/about */}
                <div className="flex flex-col md:flex-row justify-between items-center">
                    {/* about me */}
                    <div className="text-left md:w-1/2">
                        <h2 className="text-4xl text-blue-500 dark:text-blue-400 mb-5" style={{fontFamily: "Libre Baskerville"}}>My Story</h2>
                        <p className="text-gray-700 dark:text-gray-300">I'm <span className="text-blue-700 dark:text-blue-400 text-2xl" style={{fontFamily: "Libre Baskerville"}} >Youssef Ben Osman,</span> a Computer Science graduate with a strong interest in data, analytics, and business operations.
                            Throughout my academic and professional experience, I’ve worked on projects involving data analysis, dashboards, CRM systems, and process optimization. 

                            I enjoy working at the intersection of technology and business, translating data into insights that help teams improve performance and make informed decisions. I’m continuously learning and adapting to new tools, methodologies, and real-world use cases.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                            <p className="flex  items-center gap-2 text-gray-700 dark:text-gray-300"><BsFileBarGraph className="text-blue-700 dark:text-blue-400 text-2xl hover:animate-spin"/>Data Analysis & Insights</p>
                            <p className="flex  items-center gap-2 text-gray-700 dark:text-gray-300"><TbTableColumn className="text-blue-700 dark:text-blue-400 text-2xl hover:animate-ping"/>Dashboarding & Reporting</p>
                            <p className="flex  items-center gap-2 text-gray-700 dark:text-gray-300"><IoIosGlobe className="text-blue-700 dark:text-blue-400 text-2xl hover:animate-bounce"/>Web Performance</p>
                            <p className="flex  items-center gap-2 text-gray-700 dark:text-gray-300"><LuBrain className="text-blue-700 dark:text-blue-400 text-2xl hover:animate-pulse"/>Analytical Problem Solving</p>
                        </div>
                    
                    </div>

                    {/* Tech stack */}
                    <div className="text-right flex flex-col mt-5 justify-center items-center md:w-1/2">
                        <h2 className="text-4xl text-blue-500 dark:text-blue-400 mb-5" style={{fontFamily: "Libre Baskerville"}}>Tech Stack</h2>
                        <div className="flex flex-col justify-center items-start gap-5">
                            <div className="flex flex-col justify-center items-start gap-2">

                                {/* languages */}
                                <h2 className="text-2xl text-blue-500 dark:text-blue-400 mb-5 " style={{fontFamily: "Libre Baskerville"}}>Languages</h2>
                                <div className="flex justify-center items-start gap-5">
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><FaHtml5 className="text-rose-500" /> HTML</p>
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><FaCss3 className="text-blue-500"/> CSS</p>
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><IoLogoJavascript className="text-orange-500"/> JavaScript</p>
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><TbBrandMysql className="text-blue-500"/> SQL</p>
                                </div>
                            </div>

                            {/*libraries/frameworks  */}
                            <div className="flex flex-col justify-center items-start gap-2">
                                <h2 className="text-2xl text-blue-500 dark:text-blue-400 mb-5 " style={{fontFamily: "Libre Baskerville"}}>Frameworks/Libraries</h2>
                                <div className="flex justify-center items-start gap-5">
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><FaReact className="text-blue-500 animate-spin" /> React</p>
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><RiTailwindCssFill className="text-blue-500"/>Tailwind CSS</p>
                                     <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><BiLogoFlask className="text-purple-500"/> Flask</p>
                                </div>
                            </div>

                            {/* tools */}
                            <div className="flex flex-col justify-start items-start gap-2">
                                <h2 className="text-2xl text-blue-500 dark:text-blue-400 mb-5 " style={{fontFamily: "Libre Baskerville"}}>Tools</h2>
                                <div className="flex justify-center items-start gap-5">
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><FaSalesforce className="text-black dark:text-gray-300" /> CRM Systems (Salesforce)</p>
                                    <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><FaNpm className="text-rose-500"/>npm</p>
                                     <p className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300"><SiVite className="text-rose-500"/> Vite</p>
                                </div>
                            </div>

                        </div>
                        

                    </div>
                </div>
            </section>
        </>
    )
}