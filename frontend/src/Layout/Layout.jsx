import Header from '../pages/Header/Header'
import Footer from '../pages/Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
     return (
        <>
        <Header fixed={false}/>
        <Outlet/>
        <Footer/>
        </>
     )
}

export default Layout