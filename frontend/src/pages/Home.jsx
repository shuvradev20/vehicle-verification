import { Link } from 'react-router-dom';

function Home() {

  return (
    <div className="px-5 md:px-20 relative w-full bg-gradient-to-b from-[#132737] to-[#092030] min-h-[80vh]">
      <div className="flex flex-col h-full">
        <div className="w-full flex py-1 justify-end items-center space-x-4 md:space-x-6">
          <Link
            className="cursor-pointer text-gray-300 hover:text-white"
            to={'/admin/sign-up'}
          >
            Admin Sign Up
          </Link>

          <div className="w-px h-4 bg-gray-300"></div>
          
          <Link
            className="cursor-pointer text-gray-300 hover:text-white"
            to={'/admin/sign-in'}
          >
            Sign In
          </Link>
        </div>

        <div className="flex w-full flex-col justify-start items-center px-10">
          <h1 className="text-3xl md:text-4xl text-gray-100 text-center font-bold pt-16 md:pt-20">
            JKKNIU Campus <br /> 
            <span className="md:pt-4 block">Vehicle Access Permit</span>
          </h1>

          <p className="text-base max-w-3xl px-2 md:px-8 text-gray-300 leading-relaxed text-center pt-10">
            "JKKNIU CVAP improves campus security by managing vehicle registrations for students, teachers, and staff. Vehicle owners can register their bikes or cars through the app. Admins review and approve each registration. Once approved, every vehicle gets a unique QR code sticker. Admins can scan it to verify the vehicle belongs to JKKNIU. This ensures only registered vehicles are recognized and keeps the campus safe."
          </p>

          <Link
            style={{ color: 'white' }}
            className="bg-[#34aa65] px-6 py-2 rounded-lg font-semibold hover:bg-[#0f8b43] transition my-10"
            to={'/vehicle-owner/register'}
          >
            Register Your Vehicle
          </Link>
        </div>
      </div>

    </div>
  )
}

export default Home
