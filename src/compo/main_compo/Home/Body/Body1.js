import {info1} from "./body_utils/utils1.js"
function Body1()
{
    return <div className ="flex flex-col mx-auto container">
                <h2 className = "font-bold text-xl">Shop groceries on Instamart</h2>
                <div className = "flex container gap-5 p-10 flex-row overflow-x-auto">
                    {
                        info1.map((element,idx)=>
                        {
                            return  <div key = {element.id} className = "shrink-0 flex flex-col items-center justify-center w-36" >
                                            <a  href={element.action.link} className="cursor-pointer">
                                            <img className = "object-cover h-45 w-36" src = {`https://media-assets.swiggy.com/swiggy/image/upload/${element?.imageId}`}></img>
                                            </a>
                                            <div className = "pt-3 flex row flex-wrap justify-center items-center">
                                                <h2 className = "text-[20px] text-black font-bold text-center">{element.action.text}</h2>
                                            </div>
                                            
                                    </div>
                                   
                       })
                    }
                </div>
           </div> 
}
export default Body1