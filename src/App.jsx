import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Body from "./components/Body"
import Login from "./components/Login"
import Feed from "./components/Feed"
import Dashboard from "./components/Dashboard"
import Profile from "./components/Profile";
import Connections from './components/Connections'
import Requests from "./components/Requests"

import { Provider } from 'react-redux'
import appstore from './utils/appStore'

function App() {

  return (
    <>
    <Provider store={appstore}>
      <BrowserRouter basename="/" >
        <Routes>
           <Route path="/" element={<Body />}>
              <Route path="/" element={<Feed />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/connections" element={<Connections />} />
              <Route path="/requests" element={<Requests />} />
              {/* <Route path="/premium" element={<Premium />} />
              <Route path="/chat/:targetUserId" element={<Chat />} />  */}
           </Route>      
        </Routes>      
      </BrowserRouter>
    </Provider>
      
    </>
  )
}


export default App
