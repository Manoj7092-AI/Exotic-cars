import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Mappingconcept from './components/Mappingconcept'
import Header from './Header'
import Hooks from './components/Hooks'
import Meals from './components/Meals'
import Cars from './components/Cars'
import CarDetails from './components/CarDetails'

function App() {
  return (
    <>
     <Routes>
       <Route path="/" element={<Cars />} />
       <Route path="/car/:id" element={<CarDetails />} />
     </Routes>
    </>
  )
}

export default App;