
 
import NavBar from './component/NavBar/NavBar'
import LandingPage from './pages/landingPage/LandingPage'
import Login from './pages/login/Login'
import Register from './pages/register/Register'
import {Route, Routes} from 'react-router-dom'
import { Todo } from './pages/dashBoard/Todo'
import TodoNavbar from './component/NavBar/TodoNavbar'
import { useRef } from 'react';
 


function App() { 

  return (
    <>
    {/* <NavBar/>  */}
    <Routes>
      <Route path='/' element={<><NavBar/><LandingPage/></>}/>
      <Route path='/login' element={<><NavBar/><Login/></>}/>
      <Route path='/register' element={<><NavBar/><Register/></>}/>
      <Route 
        path='/todo' 
        element={
        <><TodoNavbar/><Todo/></>
        }/>
      </Routes> 

    </>
  )
}

export default App
