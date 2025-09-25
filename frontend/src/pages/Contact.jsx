import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { faSquareWhatsapp } from '@fortawesome/free-brands-svg-icons';

function Contact() {
  return (
    <div className="px-6 md:px-40 relative w-full bg-gradient-to-b from-[#132737] to-[#092030] min-h-[80vh]">
      <div className='pt-12 '>
          <p className="text-3xl md:pl-12 font-bold mb-12 text-gray-200">Contact Us</p>
          <ul className="w-full md:pl-22 mt-6 text-sm mb-15 h-auto text-gray-300">
            <li className=" transition duration-300 flex items-center mb-2">
              <a href="tel:+8801700000000" className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} size="lg" className="text-inherit" />
                +880 1712 564429 | +880 1750 944287
              </a>
            </li>
            <li className=" transition duration-300 flex items-center mb-2">
              <a href="tel:+8801700000000" className="flex items-center gap-2">
                <FontAwesomeIcon icon={faSquareWhatsapp} size="xl" className="text-inherit" />
                +880 1712 564429
              </a>
            </li>
            <li className=" transition duration-300 flex items-center mb-2">
              <a href="https://mail.google.com/mail/?view=cm&to=contact@emtech-jkkniu.org" target="blank" className="flex items-center gap-3">
                <FontAwesomeIcon icon={faEnvelope} size="lg" className="text-inherit pl-0.5" />
                contact@jkkniu-cvap.org
              </a>
            </li>
            <li className="transition duration-300 flex items-start gap-4 md:gap-2 mb-2">
              <FontAwesomeIcon icon={faMapMarkerAlt} size="xl" className="text-inherit pt-1 pl-1 md:pl-0 md:pt-0" />
              <span> Department of EEE, 4th Floor, Science Building, JKKNIU, Trishal, Mymensingh-2224, BD</span>
            </li>
          </ul>
      </div>
     
    </div>
  )
}

export default Contact