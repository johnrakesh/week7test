
import { createRoot } from 'react-dom/client'
// import './index.css'
import {Navbar} from './App.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import {Register} from './Register.jsx'
import { NotFound } from './NotFound.jsx'
import { Users } from './Users.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Register/>}></Route>
      <Route path="/users" element={<Users/>}></Route>
      <Route path="/users/:userId" element={<Users/>}></Route>
      <Route path="*" element={<NotFound/>}></Route>

    </Routes>


   

   </BrowserRouter>
  
  
)
