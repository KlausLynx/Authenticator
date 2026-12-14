import Router from "./router"
import { RouterProvider } from "react-router"
import { Provider } from "react-redux"
import store from "./store/store"

function App () {
  return (
    <Provider store={store}>
      <div className="App font-almendra">
        <RouterProvider router={Router}/>
      </div>
    </Provider>
  )
}
export default App