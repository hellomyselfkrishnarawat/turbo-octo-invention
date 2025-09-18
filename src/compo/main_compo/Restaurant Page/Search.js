import {Link} from "react-router"
export default function Search({id})
{
    return <Link to={`/dashboard/city/dehradun/${id}/search`}>
                <div className = "w-[100vw] mx-auto container my-5">
                    <input placeholder="Search for dishes" className="border-cyan-200 border rounded-xl h-[5vh] w-[100%] text-center p-2"></input>
                </div>
            </Link>
            
}