import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { useState } from "react"
import { Increament,Decreament,AddItem,RemItem } from "../Store and Slice/slice"
import Banner from "../Banner/Banner"
function Button_Function({id})
{
  const dispatch = useDispatch()
  const [Button,setButton] = useState(false)
  let Item = 0;
  const Cart_Arr = useSelector((state)=>state.slice.Cart_Arr)
  for (const val of Cart_Arr)
  {
    if(val.card.info.id==id)
    {
      Item = val.card.info.number
    }
  }

    return (<>
            {Item===0?(<button onClick={()=>{
                                  
                                  dispatch(AddItem(id))
                                  dispatch(Increament(id))
                                }} className = "absolute left-13  bottom-[-13px] text-green-400 p-2 h-10 w-20  text-center rounded-xl font-bold shadow-white shadow-md bg-white border">ADD</button>):(
                                  <div className = "flex flex-row justify-between  text-green-400 p-2 h-10 w-20  text-center rounded-xl font-bold shadow-white shadow-md bg-white border absolute left-13  bottom-[-13px]">
                                    <button onClick={()=>{
                                        Item===1?dispatch(RemItem(id)):dispatch(Decreament(id))
                                            
                                
                                
                                      }}>-</button>
                                    <div>{Item}</div>
                                    <button onClick={()=>{
                                     

                                      dispatch(Increament(id))
                                      
                                      }}>+</button>
                                  </div>
                                )}

          </>)
}
function Card({element})
{
return(
    <div className = "flex flex-row w-[100%] items-center gap-2">
        <div className="flex flex-col w-[70%] p-4">
            <div className = "text-gray-700 font-bold text-lg">{element.card.info.name}</div>
            <div className="font-bold text-black text-lg">₹{element.card.info.defaultPrice/100*element.card.info.number}</div>
            <div className="font-bold text-lg">⭐{element.card.info.ratings.aggregatedRating.rating}</div>
            <div className="text-gray-400 max-w-[50vw]">{element.card.info.description}</div>
        </div>
        <div className="flex w-[30%] relative flex-col">
            <img  className ="h-36 w-44 mt-15 rounded-2xl shadow-md shadow-white" src={`https://media-assets.swiggy.com/swiggy/image/upload/${element.card.info.imageId}`}>
            </img>
            {<Button_Function id  = {element.card.info.id}/>  }
        </div>
    </div>
    )
}
export default function Checkout()
{
   
    const arr = useSelector((state)=>state.slice.Cart_Arr)
    console.log(arr)
    return <div className = "flex flex-col w-[100vw]">
                <Banner></Banner>
                  
                <div className = "flex flex-col w-[100vw] items-center mt-5">
                    
                    <div className = "flex flex-col w-[50%] shadow-md bg-amber-50">
                        {
                            arr.map((element)=>{
                               return <Card element = {element} key = {element.card.info.id}></Card>
                            })
                        }
                    </div>
                 
                </div>
                
           </div>
}
