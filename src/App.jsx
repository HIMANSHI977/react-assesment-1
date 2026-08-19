import {lazy,Suspense} from 'react';
import { Route,Routes } from 'react-router'
import Home from './components/Home'
import Products from './components/Products'
const Checkout=lazy(()=>import ('./components/Checkout.jsx'))
import Navbar from './components/Navbar'
const ProductDetails=lazy(()=>import ('./components/ProductDetails.jsx'))
function App() {
  return (
    <>
    <Navbar/>
    < Routes>
    
<Route path='/' element={<Home/>}/>
<Route path='/Products' element={<Products/>}/>
<Route path='/Checkout' element={<Checkout/>}/>
<Route path='/Product/:id'  element={<ProductDetails/>}/>
    </Routes>
    </>
  )
}

export default App