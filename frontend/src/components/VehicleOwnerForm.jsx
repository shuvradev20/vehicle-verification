import { useForm } from 'react-hook-form';
import axiosInstance from '../api/axiosInstance';
import Input from './Input';
import Button from './Button';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

export default function VehicleOwnerForm() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [previewLicenseImage, setPreviewLicenseImage] = useState(null);
  const [previewDocumentImage, setPreviewDocumentImage] = useState(null);


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewImage(URL.createObjectURL(file));
  }

  const handleLicenseImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewLicenseImage(URL.createObjectURL(file));
  }

  const handleDocumentImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewDocumentImage(URL.createObjectURL(file));
  }

  const removeImage = () => { 
    setPreviewImage(null); 
    document.getElementById("image").value = null; 
  }

  const removeLicenseImage = () => { 
    setPreviewLicenseImage(null); 
    document.getElementById("licenseImage").value = null; 
  }

  const removeDocumentImage = () => { 
    setPreviewDocumentImage(null); 
    document.getElementById("documentImage").value = null; 
  }

  const vehicleOwnerRegistration = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('fullName', data.fullName);
      formData.append('email', data.email);
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('nid', data.nid);
      formData.append('address', data.address || '');
      formData.append('image', data.image[0]);
      formData.append('vehicleType', data.vehicleType);
      formData.append('vehiclePlateNumber', data.vehiclePlateNumber)
      formData.append('chassisNumber', data.chassisNumber);
      formData.append('licenseImage', data.licenseImage[0]);
      formData.append('documentImage', data.documentImage[0]);

      const response = await axiosInstance.post(
        '/vehicle-owners/',
        formData,
        { withCredentials: true }
      );

      if (response.data.success) {
        setSuccessMessage("Registration submitted. It will be approved by admin and you will receive a confirmation email.");
        reset();
        setPreviewImage(null);
        setPreviewLicenseImage(null);
        setPreviewDocumentImage(null);

        setTimeout(() => setSuccessMessage(''), 10000);
      }
    } catch (error) {
      console.error('Error uploading data:', error);
      setSuccessMessage(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="w-full max-w-5xl py-8 px-3 md:px-8 rounded-lg shadow-2xl">
        
        <div className='py-8 rounded-t-xl border-b border-gray-700'>
          <h2 className="text-3xl font-semibold text-center text-gray-200 mb-2">
            Register as a Vehicle Owner
          </h2>
          <p className="text-center text-sm text-gray-400 mb-4">
            Complete the form below to register your vehicle. Fields marked with <span className="text-red-700">*</span> are mandatory.
          </p>
        </div>
        
        <form onSubmit={handleSubmit(vehicleOwnerRegistration)} className={`space-y-6 ${loading ? "cursor-not-allowed opacity-50" : ""}`}>
          
          <div className='mt-8 mb-6'>
            <h3 className="text-gray-200 text-xl mb-1">Personal Details</h3>
            <p className="text-gray-400 text-sm mb-4">
              Enter your personal details. These help us verify your identity and contact you if needed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name *"
                placeholder="Enter your full legal name"
                {...register('fullName', { required: 'Full name is required' })}
                error={errors.fullName?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
              <Input
                label="Email *"
                type="email"
                placeholder="Enter your email address"
                {...register('email', {
                  required: 'Email is required',
                  validate: {
                    matchPattern: (value) =>
                      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                      'Enter a valid email address',
                  },
                })}
                error={errors.email?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
              <Input
                label="Phone Number *"
                placeholder="Enter your contact number"
                {...register('phoneNumber', { required: 'Phone number is required' })}
                error={errors.phoneNumber?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
              <Input
                label="National ID (NID) *"
                placeholder="Enter your National ID number"
                {...register('nid', { required: 'NID is required' })}
                error={errors.nid?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
            </div>
          </div>
          
          <Input
            label="Address *"
            type="textarea"
            placeholder="Enter your current residential address"
            {...register('address', { required: 'Address is required' })}
            error={errors.address?.message}
            disabled={loading}
            className={`h-20 ${loading ? "cursor-not-allowed" : ""}`}
          />

          <div className='my-8'>
            <h3 className="text-gray-200 text-xl mb-1">Vehicle Information</h3>
            <p className="text-gray-400 text-sm mb-4">
              Provide details about the vehicle you want to register, including the vehicle type and plate number. This ensures accurate record-keeping. If the vehicle plate number is not available, enter the Chassis number.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Vehicle Type *</label>
                <div className="px-3 py-2 rounded-md text-gray-400 border border-gray-700 flex flex-col gap-2">
                  <label className="flex text-sm items-center gap-2">
                    <input
                      type="radio"
                      value="Car"
                      {...register('vehicleType', { required: 'Vehicle type is required' })}
                      className="accent-indigo-500"
                      disabled={loading}
                    /> Car
                  </label>
                  <label className="flex text-sm items-center gap-2">
                    <input
                      type="radio"
                      value="Bike"
                      {...register('vehicleType', { required: 'Vehicle type is required' })}
                      className="accent-indigo-500"
                      disabled={loading}
                    /> Bike
                  </label>
                </div>
                {errors.vehicleType && (
                  <p className="text-red-700 text-sm mt-1">{errors.vehicleType.message}</p>
                )}
              </div>

              <div className="grid grid-rows-1">
                <Input
                  label="Vehicle Plate Number"
                  {...register('vehiclePlateNumber', {
                    validate: (value) => {
                      const chassisNumberValue = watch('chassisNumber');
                      if (!value?.trim() && !chassisNumberValue?.trim()) {
                        return "Either vehicle plate number or chassis number is required";
                      }
                      return true;
                    }
                  })}
                  error={errors.vehiclePlateNumber?.message}
                  disabled={loading}
                  className={loading ? "cursor-not-allowed" : ""}
                />
                <Input
                  label="Chassis Number"
                  {...register('chassisNumber', {
                    validate: (value) => {
                      const plateValue = watch('vehiclePlateNumber');
                      if (!value?.trim() && !plateValue?.trim()) {
                        return "Either vehicle plate number or chassis number is required";
                      }
                      return true;
                    }
                  })}
                  error={errors.engineNumber?.message}
                  disabled={loading}
                  className={loading ? "cursor-not-allowed" : ""}
                />
              </div>
            </div>
          </div>

          <div className='my-8'>
            <h3 className="text-gray-200 text-xl mb-1">Upload Required Documents</h3>
            <p className="text-gray-400 text-sm mb-4">
             Upload images for verification. Profile photo and University ID Card are required. Vehicle Registration Certificate (VRC) is optional; if available, upload it. If the VRC is not available, upload a photo of the vehicle’s chassis number instead.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <UploadField
                label="Profile Photo *"
                preview={previewImage}
                handleChange={handleImageChange}
                removePreview={removeImage}
                id="image"
                registerField={register('image', {
                  required: 'Profile photo is required',
                  validate: {
                    size: (files) => (files && files[0]?.size <= 1024000) || 'Image must be under 1MB',
                  },
                })}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />

              <UploadField
                label="Vehicle Reg. Certificate *"
                preview={previewLicenseImage}
                handleChange={handleLicenseImageChange}
                removePreview={removeLicenseImage}
                id="licenseImage"
                registerField={register('licenseImage', {
                  required: 'Vehicle Registration Certificate is required',
                  validate: {
                    size: (files) => (files && files[0]?.size <= 1024000) || 'Image must be under 1MB',
                  },
                })}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />

              <UploadField
                label="University ID Card *"
                preview={previewDocumentImage}
                handleChange={handleDocumentImageChange}
                removePreview={removeDocumentImage}
                id="documentImage"
                registerField={register('documentImage', {
                  required: 'Vehicle document is required',
                  validate: {
                    size: (files) => (files && files[0]?.size <= 1024000) || 'Image must be under 1MB',
                  },
                })}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
            </div>
          </div>

          {successMessage && <p className="text-green-700 text-center text-sm mt-2">{successMessage}</p>}

         <Button
            type="submit"
            disabled={loading}
            className={`px-6 text-white py-2 font-medium transition mt-4 w-full md:w-48
              ${loading ? "bg-[#0f8b43] opacity-50 cursor-not-allowed" : "bg-[#34aa65] hover:bg-[#0f8b43]"}`}
          >
            {loading ? "Submitting..." : "Submit Registration"}
          </Button>

        </form>
      </div>
    </div>
  );
}

function UploadField({ label, preview, handleChange, removePreview, id, registerField, disabled }) {
  return (
    <div>
      <label className="block text-gray-400 mb-2">{label}</label>
      <div className="flex flex-col justify-center rounded-lg border border-dashed border-gray-600 px-4 py-4 bg-gray-700">
        <div className="text-center">
          {!preview ? (
            <>
              <div className="mt-2 flex text-sm text-gray-400 justify-center items-center gap-2">
                <label htmlFor={id} className="relative cursor-pointer w-28 h-10 rounded-md bg-white/10 px-3 font-semibold text-indigo-400 hover:text-indigo-300">
                  <span>Upload Image</span>
                  <input
                    id={id}
                    type="file"
                    accept="image/png, image/jpeg, image/jpg"
                    className="sr-only"
                    {...registerField}
                    onChange={(e) => { handleChange(e); registerField.onChange(e); }}
                    disabled={disabled}
                  />
                </label>
                <p>or drag and drop</p>
              </div>
              <p className="text-xs pt-1 text-gray-400">PNG, JPG, JPEG up to 1MB</p>
            </>
          ) : (
            <div className="relative inline-block">
              <img src={preview} alt="Preview" className="mx-auto h-15 w-22 object-cover" />
              <button type="button" 
                onClick={removePreview} 
                className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 border border-gray-400 text-gray-400 hover:bg-gray-600 hover:text-white rounded-full p-0.5 text-xs"
                disabled={disabled}
                >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
