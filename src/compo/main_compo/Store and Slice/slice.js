import { createSlice } from "@reduxjs/toolkit";
import { data } from "../Restaurant Page/Rest_Menu.js"
const slice = createSlice({
    name : "CartSlice",
    initialState : {
        Cart_Items : 0,
        Cart_Arr : []
    },
    reducers : {
        Increament : (state,actions)=>{
            state.Cart_Items = state.Cart_Items + 1;
            const id = actions.payload
            state.Cart_Arr.forEach((element)=>{
                if(element?.card?.info?.id == id)
                {
                   (element.card.info.number)?(element.card.info.number0)+=1:(element.card.info.number = 1)

                }
               
            })
        },
        Decreament : (state,actions)=>{
            state.Cart_Items = state.Cart_Items - 1;
            const id = actions.payload
            state.Cart_Arr.forEach((element)=>{
                if(element?.card?.info?.id == id)
                {
                    element.card.info.number = (element.card.info.number || 0) - 1;

                }
               
            })
        },
        AddItem : (state,actions)=>{
            const id = actions.payload;
            // data.map((element)=>{
            //     element?.card?.card?.itemCards?.map((item)=>{
            //         if( item?.card?.info?.id==id){
            //             state.Cart_Arr.push(item)    
            //         }
            //         return
            //     })
            //     return
            // })
       let found = false;

for (const val of data) {
  for (const val2 of val?.card?.card?.itemCards || []) {
    if (val2?.card?.info?.id === id) {
      state.Cart_Arr.push(val2);
      found = true;
      break; // break inner loop
    }
  }
  if (found) break; // break outer loop
}


        },
        RemItem : (state,actions) => {
            state.Cart_Items = state.Cart_Items - 1;
            const id = actions.payload;
            state.Cart_Arr = state.Cart_Arr.filter((element)=>{
                return element?.card?.info?.id!=id
            })
        }
    }
})
export const {Increament,Decreament,AddItem,RemItem} = slice.actions
export default slice.reducer