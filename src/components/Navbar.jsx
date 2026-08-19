import { Link } from "react-router";
import React from 'react'

function Navbar() {
  return (
<>
<div className="nav">
    <h1>Shopify</h1>

<Link to='/'>Home</Link>
<Link to='/Products'>Cart</Link>
<Link to='/Checkout'> Checkout</Link>
</div>

</>  )
}

export default Navbar