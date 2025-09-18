import { useState } from "react"
export default function Menu_Filter_Buttons({isVeg,setVeg})
{
    const [color,setColor] = useState("white")
    return <div className = "flex flex-row gap-5 mx-auto container mt-5">
                <button onClick = {()=>{
                   if(isVeg === true)
                   {
                    setVeg(null)
                   }
                   else
                   {
                    setVeg(true)
                   }
                }} className ={`${isVeg?"bg-green-400 text-white":"bg-white"} font-bold text-xl border rounded-xl p-3 hover:bg-green-400 hover:text-white`}>🥦 Veg</button>
                <button onClick = {()=>{
                   if(isVeg === false)
                   {
                    setVeg(null)
                   }
                   else
                   {
                    setVeg(false)
                   }
                }} className={`hover:bg-red-400 hover:text-white font-bold text-xl border rounded-xl p-3 ${isVeg===false?"bg-red-400 text-white":"bg-white"}`}>🍖 Non-Veg</button>
           </div>
}