import React from 'react'
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

export default function Footer() {

  return (
    <footer className="max-w-6xl mx-auto h-full pb-10 pt-5 border-t-4 border-gray-800">
      <div className="flex justify-center items-center">
        <div className="text-md text-white font-poppins">
          © {new Date().getFullYear()} Build by Sajith Perera. 
        </div>
      </div>
      
    </footer>
  );
}

