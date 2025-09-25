import { useForm } from 'react-hook-form';
import axiosInstance from '../api/axiosInstance';
import Input from './Input';
import Button from './Button';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [previewImage, setPreviewImage] = useState(null);
  const [previewDocumentImage, setPreviewDocumentImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewImage(URL.createObjectURL(file));
  };

  const handleDocumentImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewDocumentImage(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setPreviewImage(null);
    document.getElementById("image").value = null;
  };

  const removeDocumentImage = () => {
    setPreviewDocumentImage(null);
    document.getElementById("document").value = null;
  };

  const signUp = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('image', data.image[0]);
      formData.append('documentImage', data.documentImage[0]);
      formData.append('userName', data.userName);
      formData.append('fullName', data.fullName);
      formData.append('email', data.email);
      formData.append('password', data.password);

      const response = await axiosInstance.post(
        '/admin/',
        formData,
        { withCredentials: true }
      );

      if (response.data.success) {
        setSuccessMessage("Your admin account request has been submitted. After approval, you will receive a confirmation email.");
        reset();
        setPreviewImage(null);
        setPreviewDocumentImage(null);
        setTimeout(() => setSuccessMessage(''), 10000);
      }
    } catch (error) {
      console.error('Error uploading data:', error);
      setSuccessMessage(error.response?.data?.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="w-full max-w-5xl py-8 px-3 md:px-8 rounded-lg shadow-2xl">
        
        <div className="py-8 rounded-t-xl border-b border-gray-700">
          <h2 className="text-3xl font-semibold text-center text-gray-200 mb-2">
            Admin Sign Up
          </h2>
          <p className="text-center text-sm text-gray-400 mb-4">
            Fill out the form to request an admin account. Fields with <span className='text-red-500'>*</span> are required.
          </p>
        </div>

        <form onSubmit={handleSubmit(signUp)} className={`space-y-6 ${loading ? "cursor-not-allowed opacity-50" : ""}`}>
          
          <div className="my-8">
            <h3 className="text-gray-200 text-xl mb-1">Account Information</h3>
            <p className="text-gray-400 text-sm mb-4">
              Provide your account details to set up your admin profile.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Username *"
                placeholder="Enter username"
                {...register('userName', { required: 'Username is required' })}
                error={errors.userName?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
              <Input
                label="Full Name *"
                placeholder="Enter your full legal name"
                {...register('fullName', { required: 'Full name is required' })}
                error={errors.fullName?.message}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
            </div>
            <Input
              label="Email *"
              type="email"
              placeholder="Enter email address"
              {...register('email', {
                required: 'Email is required',
                validate: {
                  matchPattern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    'Invalid email address',
                },
              })}
              error={errors.email?.message}
              disabled={loading}
              className={loading ? "cursor-not-allowed" : ""}
            />
            <Input
              label="Password *"
              type="password"
              placeholder="Enter password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              error={errors.password?.message}
              disabled={loading}
              className={loading ? "cursor-not-allowed" : ""}
            />
          </div>

          <div className="my-8">
            <h3 className="text-gray-200 text-xl mb-1">Upload Required Documents</h3>
            <p className="text-gray-400 text-sm mb-4">
              Upload your profile photo and verification document.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UploadField
                label="Profile Photo *"
                preview={previewImage}
                handleChange={handleImageChange}
                removePreview={removeImage}
                id="image"
                registerField={register('image', {
                  required: 'Profile photo is required',
                  validate: {
                    size: (files) =>
                      (files && files[0]?.size <= 1024000) || 'Image must be under 1MB',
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
                  required: 'Document image is required',
                  validate: {
                    size: (files) =>
                      (files && files[0]?.size <= 1024000) || 'Document must be under 1MB',
                  },
                })}
                disabled={loading}
                className={loading ? "cursor-not-allowed" : ""}
              />
            </div>
          </div>

          {successMessage && (
            <p className="text-green-700 text-center text-sm mt-2">{successMessage}</p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className={`px-6 text-white py-2 font-medium transition mt-4 w-full md:w-48
              ${loading ? "bg-[#0f8b43] opacity-50 cursor-not-allowed" : "bg-[#34aa65] hover:bg-[#0f8b43]"}`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </Button>

          <p className="text-center text-gray-400 mt-4 text-sm">
            Already have an account?{" "}
            <a href="/admin/sign-in" className="text-indigo-400 hover:text-indigo-300">
              Sign In
            </a>
          </p>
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
              <button type="button" onClick={removePreview} className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 border border-gray-400 text-gray-400 hover:bg-gray-600 hover:text-white rounded-full p-0.5 text-xs">
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
