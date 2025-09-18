import { useState } from "react"
import { data } from "../Restaurant Page/Rest_Menu.js"
import { Increament,Decreament,AddItem,RemItem} from "../Store and Slice/slice.js"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
function Button_Function({id})
{
  const dispatch = useDispatch()
  const [Button,setButton] = useState(false)
  const Cart_Arr = useSelector((state)=>state.slice.Cart_Arr)
  
  let Item = 0;
   for (const val of Cart_Arr)
  {
    if(val?.card?.info?.id==id)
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
                                       dispatch(Decreament(id))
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
function CreateCard({details})
{
    console.log(details)
    return <div className = "flex flex-col gap-3">
                <div className = "flex flex-row justify-between mx-auto container w-[100vw]">
                <div className = "flex flex-col gap-3">
                   <div className = "font-bold text-xl max-w-[50vw] text-gray-700">{details.card.info.name}</div>
                   <div className = "font-bold text-lg">₹{details.card.info.defaultPrice/100}</div>
                   <div className ="">⭐{details.card.info.ratings.aggregatedRating.rating}</div>
                   <div className = "text-gray-400 max-w-[50vw]">{details.card.info.description}</div>
                </div>
               <div className = "w-[30%] flex relative">
                    <img className =" h-36 w-44 mt-15 rounded-2xl shadow-md shadow-white" src={`https://media-assets.swiggy.com/swiggy/image/upload/${details.card.info.imageId}`}></img>
                   <Button_Function id = {details.card.info.id}></Button_Function>
                </div>
            </div>
                <div className = "rounded bg-gray-50 h-[0.5vh] w[100vw] mx-auto container mt-5"></div>
           </div>
           
}
function GetSearchResults({search_data})
{
    let st = new Set()
    return <div className = "flex flex-col gap-3">
                {data.map((element)=>{
                       return   element.card?.card?.itemCards?.map((items)=>{
                    return (
  (items?.card?.info?.name?.toLowerCase().includes(search_data) &&
   !st.has(items?.card?.info?.name))
    ? (() => {
        st.add(items?.card?.info?.name); // add first
        return <CreateCard details={items} key ={items.card.info.id}/>; // then render
      })()
    : null
);

                    })
                })}
           </div>

}
export default function SearchRoute()
{
    const [search_data,setSearch_data] = useState('')
    return <div className = "flex flex-col gap-2 w-[100vw]">
             
                <div className = "w-[100vw] mx-auto container my-5">
                    <input onChange = {(event)=>{
                        setSearch_data(event.target.value)
                    }
                }
                     placeholder="Search for dishes" value={search_data} className="border-cyan-200 border rounded-xl h-[5vh] w-[100%] text-center p-2"></input>
                </div>
               { search_data.length>1?(<GetSearchResults search_data={search_data}/>):<></>}
          </div>
}