import {createBrowserRouter} from "react-router-dom"
import Redux from "./Redux"
import Products from "./Products"
import ReadMore from "./ReadMore"
let routes=createBrowserRouter([
    {
        path:"/",
        element:<Redux></Redux>
    },
    {
    path:"/products",
    children:[
        {
            index:true,
            element:<Products></Products>

        },{
            path:":id",
            element:<ReadMore></ReadMore>
        }
    ]
}
   
])

export default routes