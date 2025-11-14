import { useRouteError } from "react-router-dom"

const Error = ()=>{
    const errors = useRouteError();
    return(
        <>
        <div className="bg-red-300 flex justify-center items-center h-screen ">
           <div className="text-2xl">
             <h2>OOPs!!</h2>
            <h2>Url not found</h2>
            <h1>{errors.status} : {errors.statusText}</h1>
           </div>
        </div>
        </>
    )
}

export default Error;