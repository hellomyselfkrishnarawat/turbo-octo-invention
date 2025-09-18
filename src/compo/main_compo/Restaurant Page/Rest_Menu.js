import {useParams} from "react-router"
import {useState,useEffect} from "react"
import { Increament,Decreament, AddItem, RemItem} from "../Store and Slice/slice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
let data;
function Button_Function({id})
{
  const dispatch = useDispatch()
  const [Button,setButton] = useState(false)
  let Item = 0;
  const Cart_Arr = useSelector((state)=>state.slice.Cart_Arr)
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
function Menu(props)
{
 
    return ( <>
        
            {
            props?.itemCards?.map((element)=>{
                return <div key = {element.card.info.id} className = "flex flex-col justify-between w-[100vw] mx-auto container gap-3">
                        <div className = "flex flex-row w-[100vw] mx-auto container">
                            <div className = "w-[70%] flex flex-col gap-2">
                                <div className ="text-gray-700 font-bold text-lg">{element.card.info.name}</div>
                                <div className ="font-bold text-black text-lg">₹{element.card.info.defaultPrice/100}</div>
                                <div className ="">⭐{element.card.info.ratings.aggregatedRating.rating}</div>
                                <div className = "text-gray-400 max-w-[50vw]">{element.card.info.description}</div>
                            </div>
                            <div className = "w-[30%] flex relative">
                                <img className =" h-36 w-44 mt-15 rounded-2xl shadow-md shadow-white" src={`https://media-assets.swiggy.com/swiggy/image/upload/${element.card.info.imageId}`}></img>
                                
                         {    <Button_Function id  = {element.card.info.id}/>  }
                            </div>
                            
                      </div>
                      <div className = "rounded bg-gray-50 h-[0.5vh] w[100vw] mx-auto container mt-5"></div>
                      </div>
            })
            }
        </>
    )
}
function  Title(props)
{
    const [Carat,setCarat] = useState(true)
    let [car,setCar] = useState("^");
  
    useEffect(()=>{
    if(!Carat)
    {
        setCar("˅")
    }
    if(Carat)
    {
        setCar("^")
    }
    },[Carat])
    return <div key = {props.element.card.card.title} className = "flex flex-col mx-auto container w-[100vw] gap-5">
                    <div className = "flex flex-row mx-auto container justify-between">
                        <div className = "font-bold text-xl">{props.element.card.card.title}</div>
                        <button className = "font-bold text-xl mr-150" onClick={()=>{
                            setCarat(!Carat)
                        }}>{car}</button>
                    </div>
                        {
                    
  Carat && (
    <Menu
      itemCards={
        props.element.card?.card?.itemCards ||
        props.element.card?.card?.categories?.itemCards
      }
    />
  )
}
                     <div className = " h-3 w[100vw] mx-auto container bg-gray-100 rounded-xl"></div>
                          
              
                 
                   {
  
}

                    
                  
                        
                    
                </div>
}       
export default function Rest_Page({isVeg,setVeg,id})
{   
    const [Rest,setRest] = useState([])
    
 useEffect(() => {

  async function fetch_rest() {
    let proxy = "https://corsproxy.io/";
    let pr = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=30.3275&lng=78.0325&restaurantId=${id}&submitAction=ENTER`;

    let result = await fetch(proxy + pr);
    result = await result.json();
    result = result.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards;

    // only keep categories with title
    result = result.filter((element) => "title" in element?.card?.card);
    data = result;
    
    // filter dishes inside each category
    result = result.map((element) => {
      let items =
        element.card?.card?.itemCards ||
        element.card?.card?.categories?.[0]?.itemCards ||
        [];

      if (isVeg === true) {
        items = items.filter((item) => item?.card?.info?.isVeg === 1);
      } else if (isVeg === false) {
        items = items.filter(
          (item) => item?.card?.info && item.card.info.isVeg !== 1
        );
      }

      return {
        ...element,
        card: {
          ...element.card,
          card: {
            ...element.card.card,
            itemCards: items,
          },
        },
      };
    });

    // remove empty categories
    result = result.filter(
      (element) => element.card?.card?.itemCards?.length > 0
    );

    setRest(result);
  }

  fetch_rest();
}, [isVeg,setRest]);



    if(Rest.length!=0)
    {   return <div className = "mt-10 flex flex-col">
                    {
            Rest.map((element)=>{
              return  <Title element = {element} key = {element.card?.card?.title}></Title>
            })
        }
               </div>
        
    }
 return <></>
}

export {data}