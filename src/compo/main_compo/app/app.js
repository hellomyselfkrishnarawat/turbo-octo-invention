import React from "react"
import ReactDOM from "react-dom/client"
import Home from "../Home/Home.js"
import Rest from "../Restaurant Route/Body/Body.js"
import {BrowserRouter,Route,Routes} from "react-router"
import Main_Restaurant from "../Restaurant Page/Main_Restaurant.js"
import SearchRoute from "../Search Route/SearchRoute.js"
import Banner from "../Banner/Banner.js"
import store from "../Store and Slice/store.js"
import { Provider } from "react-redux"
import Checkout from "../Checkout/Checkout.js"
function App()
{
    return  <Provider store = {store}>
                <BrowserRouter>
                <Routes>
                    <Route path ="/" element = {<Home></Home>}></Route>
                   
                    <Route path = "/dashboard" element = {<Banner/>}>
                    <Route path = "/dashboard/restaurants" element = {<Rest></Rest>}></Route>
                    
                    <Route path = "/dashboard/city/dehradun/:id" element = {<Main_Restaurant></Main_Restaurant>}></Route>
                    <Route path ="/dashboard/city/dehradun/:id/search" element = {<SearchRoute></SearchRoute>}></Route>

                    </Route>
                    <Route path = "/checkout" element = {<Checkout/>}></Route>
                    </Routes>
            </BrowserRouter>
            </Provider>
              
            
}
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<App></App>)