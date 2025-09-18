import { Outlet } from "react-router";
import { Link } from "react-router";
import { useSelector } from "react-redux";
export default function Banner()
{
    const nums = useSelector((state)=>state.slice.Cart_Items)
    return (
        <>
        <div className = "flex flex-row justify-between items-center mx-15 mt-1">
            <div className = "w-[10%] flex flex-row justify-around items-center mt-2">
                <Link to = "/">
                    <img className = "p-2 h-13 w-25" src = "https://logos-world.net/wp-content/uploads/2020/11/Swiggy-Emblem.png"/>
     
                </Link>
                          <div className="p-1 border-b">Other</div>
            </div>

            <div className="w-[45%] flex flex-row justify-around items-center mt-2">
                <button className="p-1 text-black">Swiggy Corporate</button>
                <button className="p-1 text-blue-400">Search</button>
                <button className="p-1 text-black">Offers</button>
                <button className="p-1 text-black">Help</button>
                <button className="p-1 text-black">Sign In</button>
                <Link to = "/checkout">
                <button className=" hover:cursor-pointer p-3  text-green-500 border rounded-xl hover:text-white hover:bg-green-500">Cart {nums}</button>
                </Link>
            </div>
            
        </div>
        <Outlet></Outlet>
        </>
        
    )
}