import { info } from "./body_utils/utils2.js"
function Body2() {
    return <>
        <div className="mt-15 flex flex-col mx-auto container">
            <h2 className="font-bold text-xl mb-10">Discover best restaurants on Dineout</h2>
            <div className="flex gap-3 flex-nowrap  overflow-x-auto">
                {
                    info.map((element) => {
                        return (<div key = {element.info.id} className="flex flex-col rounded-xl min-w-82 h-fit">
                            <a href={element.cta.link}>
                                <img className=" rounded-xl object-cover w-81 h-47" src={`https://media-assets.swiggy.com/swiggy/image/upload/${element.info.mediaFiles[0].url}`}></img>
                                <div className="px-3 pt-2 pb-3 relative">
                                    <div className="font-extrabold text-1.5xl absolute bottom-6 text-white">{element.info.name}</div>
                                    <div className="absolute bottom-6 left-150 font-extrabold text-white">{element.info.rating.value}</div>

                                </div>
                            </a>
                        </div>)
                    })
                }
            </div>
        </div>
    </>
}
export default Body2
