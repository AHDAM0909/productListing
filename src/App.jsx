import './App.css'
import Navbar from './components/Navbar'
import Product from './pages/Product'
import products from '../data.js'
import ProductDetails from './pages/ProductDetails'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import StateComponent from './pages/StateComponent'
function App() {
  return (
    <>
     <BrowserRouter>
        < Navbar />
      <Routes>
        
        <Route path="/" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
      <StateComponent />
     </BrowserRouter>
      {/* < Navbar />
      < Product /> */}
    </>
  )
}

export default App
