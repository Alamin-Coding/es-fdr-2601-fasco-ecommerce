import { Outlet } from "react-router"
import Navbar from "./Navbar"
import Footer from "../sections/Footer"
import Header from "./Header"


const Root = () => {
  return (
    <div>
       {/* <Navbar/> */}
       <Header/>
        <Outlet/>
       <Footer/>
    </div>
  )
}

export default Root