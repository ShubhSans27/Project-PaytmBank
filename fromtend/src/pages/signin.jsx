import { useState } from "react";
import { Button } from "../componentt/Button";
import { ButtonWarning } from "../componentt/ButtonWarning";
import { Heading } from "../componentt/Heading";
import { InputBox } from "../componentt/InputBox";
import { SubHeading } from "../componentt/SubHeading";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export function Signin(){
  const [ username , setUsername ] = useState( " ") ; 
  const [password , setPassword ] = useState( " ")
  const navigate = useNavigate();



    return <div className="bg-slate-300 h-screen flex justify-center">
           <div className="flex flex-col justify-center">
           <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
           <Heading label={"Sign in"} />
           <SubHeading label={"Enter your credentials to access your account"} />

           <InputBox onChange={(e) => {
               setUsername(e.target.value)
           }} placeholder= "Sanskar27@gmail.com" label={"Email"} />
           <InputBox onChange={(e) => {
            setPassword(e.target.value)
           }} placeholder="Password" label={"Password"} />
           <div  className="pt-4">
            <Button onClick={ async () => {
               const  response = await  axios.post("http://localhost:3000/api/v1/user/signin" , {
                    username ,
                    password
                 }) ;
                  (response.data.value)
                  navigate("/dashboard")
            }} label={"Signin"} />
            
           </div>
           <ButtonWarning label={"Does Not have an account?"}  buttonText={"Signup"} to={"/signup"} />
           </div>
        </div>
    </div>
}

