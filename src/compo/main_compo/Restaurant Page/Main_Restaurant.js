import Menu_Filter_Buttons from "./Menu_FIlter_Buttons"
import Rest_Page from "./Rest_Menu"
import {useState} from "react"
import Search from "./Search"
import { useParams } from "react-router"
export default function Main_Restaurant()

{
    let rest_id = useParams()
    const [isVeg,setVeg] = useState(null)
    return <div className = "flex flex-col">
           
            <Search id = {rest_id.id}></Search>
            <Menu_Filter_Buttons isVeg = {isVeg} setVeg = {setVeg}></Menu_Filter_Buttons>
            <Rest_Page id = {rest_id.id}isVeg = {isVeg} setVeg = {setVeg}></Rest_Page>
           </div>
}