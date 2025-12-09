import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import SignUp from './assets/Signup';
import Login from './assets/Login';
import Home from './assets/Home';


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/signup' element={<SignUp />} ></Route>
        <Route path='/login' element={<Login />} ></Route>
        <Route path='/' element={<Home />} ></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
