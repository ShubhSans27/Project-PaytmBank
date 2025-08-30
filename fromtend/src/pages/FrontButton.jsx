import { useNavigate } from "react-router-dom";

 export  function FrontButton(){
    const navigate = useNavigate()

    return <div>
         <div>
    <button onClick={()=> {
      navigate("/signup")
    } } > Sign Up </button>
  </div>
  <div>
    <button onClick={()=> {
        navigate("/signin")
    }}> Sign in </button>
  </div>
    </div>
}