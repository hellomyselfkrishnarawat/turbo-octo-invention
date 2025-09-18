import { Link } from "react-router"
function Header()
{
    return <>
            <header className = "bg-[#FF5200]">
                <div className = "flex justify-between mx-auto items-center container py-4">
                    <img className = "h-12 w-40" src = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"/>
                    <div className = "flex gap-8 text-white font-bold items-center">
                        <a href ="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                        <a href ="https://partner.swiggy.com/login#/swiggy">Partner With Us</a>
                        <a href ="" className = "border border-white px-4 py-3 rounded-xl">Get the App</a>
                        <a href ="" className="px-4 py-3 bg-black rounded-xl">Sign in</a>
                    </div>
                </div>
                <div className = "pt-16 pb-8 flex flex-col justify-center relative items-center w-70vw">
                    <img className = "left-0 top-0 absolute h-122 w-62" src = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"/>
                    <div className = "text-3xl text-white text-center font-bold pl-3 mx-auto">Order foot and groceries. Discover<br/>best restaurants. Swiggy it!</div>
                    <div className = "w-[70%] flex flex-row items-center justify-center gap-10 mt-5">
                        <input className = "text-center h-[6vh] w-[30%] font-light bg-white rounded-md text-sm" placeholder = "Enter your delievery location"type = "text"></input>
                        <input className = "text-center h-[6vh] w-[50%] font-light bg-white rounded-md text-sm" placeholder = "Search for restaurant, item or more"type = "text"></input>
                    </div>
                    <img className = "absolute right-0 top-0 h-122 w-62" src = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"/>
                </div>
                <div className = "flex justify-center items-center px-2 pb-5">
                    <Link to = "/dashboard/restaurants">
                           <img className="h-75 w-81 object-contain" src = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                    </Link>
                    <a href = "https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                        <img className="h-75 w-81 object-contain" src= "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
                    </a>
                    <a href = "https://www.swiggy.com/dineout">
                        <img className="h-75 w-81 object-contain" src = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img> 
                    </a>
                 
                    
                                       
                </div>
            </header>
           </>
}
// debugging
export default Header
//debugging end
