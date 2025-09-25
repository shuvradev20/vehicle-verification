import VehicleOwnerForm from "../components/VehicleOwnerForm"

function VehicleOwnerRegister() {

  return (
    <div className="py-5 px-5 md:px-80 w-screen bg-gradient-to-b from-[#132737] to-[#081e2d] h-full">
        <div className="flex justify-center items-center">
          <VehicleOwnerForm />
        </div>
    </div>
  )
}

export default VehicleOwnerRegister