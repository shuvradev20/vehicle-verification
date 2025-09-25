import Sidebar from '../components/SideBar'
import { Outlet } from 'react-router-dom'

function AdminPanel() {
  return (
    <>
      <div className='flex'>
        <Sidebar/>
        <div className="flex-1 min-h-[75vh] bg-gradient-to-b from-[#132737] to-[#092030] p-6">
          <Outlet /> 
        </div>
      </div>
    </>
  )
}

export default AdminPanel