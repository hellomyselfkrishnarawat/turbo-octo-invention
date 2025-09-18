import {info} from "./body_utils/utils0.js"
function Body()
{
    return <div className = "flex flex-col mx-auto container">
                <h2 className = "font-bold text-xl mt-10">Order our best food options</h2>
                <div className = "flex gap-5 p-10 flex-wrap justify-center items-center">
                    {
                        info.map((element,idx)=>
                        {
                            return <a key = {element.id} href={element.action.link} className="cursor-pointer">
                                <img className = "object-cover h-45 w-36" src = {`https://media-assets.swiggy.com/swiggy/image/upload/${element?.imageId}`}></img>
                            </a>
                        })
                    }
                </div>
           </div>
}
export default Body