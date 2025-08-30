import { useEffect, useState } from "react"

 

   export   function useIffOfline(){
    const  [isOnline , setIsOnline] = useState(window.navigator.onLine);

    useEffect(()=> {
        window.addEventListener("Online" , () => {
            setIsOnline(true)
        })
        window.addEventListener("offline " , () => {
            setIsOnline(false)
        })
    })

    return  isOnline
 }