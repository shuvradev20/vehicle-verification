import React from 'react'

function PrivacyPolicy() {
  return (
    <div className="px-5 md:px-40 py-10 relative w-full bg-gradient-to-b from-[#132737] to-[#092030] min-h-[80vh]">
      <p className="text-3xl md:px-12 mb-12 text-gray-100">Privacy Policy</p>
      <div className='md:px-22'>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Information We Collect</h2>
        <p className='text-gray-300 text-sm'>
          We collect necessary information from vehicle owners and admins to support vehicle verification 
          and system management. Vehicle owner data is used to generate a unique QR code sticker for their 
          registered vehicle, while admin data is used to allow secure sign-in and manage the verification system.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">How We Use the Data</h2>
        <p className='text-gray-300 text-sm'>
          The collected information is used only for vehicle verification and system management. Vehicle owner 
          data is applied in generating and validating QR code stickers, and admin data is required for secure 
          login and for overseeing the verification process. No data is used for any other purpose.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Data Sharing</h2>
        <p className='text-gray-300 text-sm'>
          We do not share data with any third parties. All data remains within the system and can only be 
          accessed by authorized admins.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Data Storage and Security</h2>
        <p className='text-gray-300 text-sm'>
          All data is securely stored and managed. Passwords are hashed, authentication tokens are encrypted, 
          and access is restricted to authorized admins only. These measures ensure the integrity and 
          confidentiality of user information.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">User Rights</h2>
        <p className='text-gray-300 text-sm'>
          Vehicle owners cannot view or edit their data once the registration form has been submitted. 
          Their details are only reflected on the generated QR code sticker. If there is a mistake in the 
          submitted information, they must contact admins via the “Contact Us” email to request corrections.
        </p>
        <p className="text-gray-300 mt-3 text-sm">
          Admins must complete their registration form to sign up. After submission, they cannot edit or 
          delete their own data. Once verified, admins can view both their registration data and all vehicle 
          owner data through the admin panel, but they do not have the ability to edit or delete any data.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Tracking</h2>
        <p className='text-gray-300 text-sm'>
          Session information and cookies are used solely to maintain login sessions and verification processes.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Policy Updates</h2>
        <p className='text-gray-300 text-sm'>
          Any updates to this policy will be posted on the website. Users are encouraged to review the policy 
          regularly to stay informed about changes.
        </p>

        <h2 className="text-lg mt-6 mb-2 text-gray-200">Contact</h2>
        <p className='text-gray-300 text-sm'>
          For any questions or concerns regarding your data, please reach out through the “Contact Us” page 
          on the website.
        </p>

      </div>
    </div>
  )
}

export default PrivacyPolicy
