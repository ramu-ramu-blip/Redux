import { createRoot } from "react-dom/client"
import App from "./App"
import { Provider } from "react-redux"
import { store } from "./store"
import Redux from "./Redux"
import App1 from "./App1"
createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        {/* <App></App> */}

       <App1></App1>
    </Provider>
)