import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  return (
    <footer className="bg-[#0f2940] text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:items-start gap-10 md:gap-30">
          <div className="flex flex-col items-center md:py-4 justify-center mr-4 md:mr-0 md:items-start">
            <div className="flex items-center">
              <div className="w-18 h-18 rounded flex items-center">
                <img 
                  src="\src\assets\jkkniu.png"
                  alt="logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-px h-12 bg-gray-500 mx-3"></div>

              <div className=" text-gray-100 text-2xl ml-2">
                JKKNIU CVAP
              </div>
            </div>
            
            
          </div>

          <div className="hidden md:block w-px bg-gray-600"></div>

          <div className="flex flex-col md:flex-row gap-8 w-full md:w-auto justify-between">
            <div>
              <h3 className="font-semibold mb-3 text-gray-200">Info</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/contact" className="hover:underline">Contact Us</a></li>
                <li><a href="/privacy-policy" className="hover:underline">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="hidden md:block w-px bg-gray-600"></div>
            <div>
              <h3 className="font-semibold mb-3 text-gray-200">Important Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://www.jkkniu.edu.bd/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center">
                    Jatiya Kabi Kazi Nazrul Islam University
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="pl-1 h-3" />
                  </a>
                </li>
                <li>
                  <a href="https://emtech-jkkniu.org/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center">
                    Emtech JKKNIU
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="pl-1 h-3" />
                  </a>
                </li>
                <li>
                  <a href="https://brta.portal.gov.bd/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center">
                    BRTA
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="pl-1 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className='text-gray-400 mt-8 md:mt-6 text-center md:text-left text-xs md:ml-26 flex items-center gap-1'>
          Design and Developed by
          <a 
            href="https://emtech-jkkniu.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className='flex items-center gap-1'
          >
            <img 
              src="\src\assets\emtech.png" 
              alt="Emtech Logo" 
              className="h-5 md:h-6 pb-0.5" 
            />
          </a>
        </p>


        <div className="border-t border-gray-700 mt-2 text-center text-xs text-gray-500">
        
        </div>
      </div>
    </footer>
  );
}
