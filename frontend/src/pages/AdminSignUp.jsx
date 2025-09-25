import SignUpForm from "../components/SignUpForm"

function SignUp() {

  return (
    <div className="py-5 px-4 md:px-100 w-screen bg-gradient-to-b from-[#132737] to-[#081e2d] h-full">
        <div className="flex justify-center items-center">
          <SignUpForm />
        </div>
    </div>
  )
}

export default SignUp