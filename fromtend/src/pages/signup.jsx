import { useState } from "react";
import { Button } from "../componentt/Button";
import { ButtonWarning } from "../componentt/ButtonWarning";
import { Heading } from "../componentt/Heading";
import { InputBox } from "../componentt/InputBox";
import { SubHeading } from "../componentt/SubHeading";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export  function  Signup   () {
   const [firstName , setFirstName] = useState("");
   const [lastName , setLastName] = useState("");
   const [username  , setUsername] = useState("");
   const [password , setPassword]  = useState("");
   const navigate = useNavigate();
   

    return <div className="bd-slate-300 h-screen flex justify-center">
        <div className="flex-flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
            <Heading label={"Sign up"} />
            <SubHeading label={"Enter your information to  create an account "} />
            <InputBox onChange={ (e) => {
                setFirstName(e.target.value);
            }} placeholder="Sanskar"  label={"First  Name "} />
            <InputBox onChange={(e) =>{
                setLastName(e.target.value);
            }} placeholder="Sahu"  label={"Last  Name "} /> 
            <InputBox onChange={(e) =>{
                setUsername(e.target.value)
            }} placeholder="sanskar27@gmail.com"  label={"Email"} />
            <InputBox onChange={(e) =>{
                setPassword(e.target.value)
            }}   placeholder="Password"  label={"Password "} /> 
            <div className="pt-4">
                <Button onClick={ async ()=>{
             const response =  await axios.post("http://localhost:3000/api/v1/user/signup" , {
                username,
                firstName,
                lastName,
                password
             } ) ;
            localStorage.setItem("token", response.data.token,)
            navigate("/dashboard")
                }} label={"Signup"} />
            </div>
            <ButtonWarning label={"Already have an account?"} buttonText={"Sign in"} to={"/signin"} />
            </div>
        </div>
    </div>

}
