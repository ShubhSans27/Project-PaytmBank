import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";
 import { Signup} from "./pages/signup";
import { Signin } from "./pages/signin";

import './App.css'
import { Dashboard } from "./pages/Dashboard";
import { SendMoney } from "./pages/Send";
import { FrontButton } from "./pages/FrontButton";
import { useIffOfline } from "./pages/offline";


function App() { 
  const isOnline = useIffOfline() ;
  if(!isOnline) {
    return <div> You are Offline </div>
  }

  
  return(
  <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element = { <FrontButton />} > </Route>
    <Route path="/signup" element={<Signup />} > </Route>
    <Route path="signin"  element={<Signin/>}  > </Route>
    <Route path="/Dashboard" element={<Dashboard/>} > </Route>
    <Route path="/send"  element={<SendMoney/>} > </Route>
   
  </Routes>
  </BrowserRouter>
  </>
  )
}

export default App
