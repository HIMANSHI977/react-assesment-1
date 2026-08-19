import React from 'react'
import { useForm } from 'react-hook-form'
function Checkout() {
  const { register, handleSubmit, watch, formState: { errors },reset } = useForm();

const onSubmit=()=>{
  <p>Order Purchased Sucessfully </p>

reset();
}
  return (
<>
<div className='Form'>
 <form onSubmit={handleSubmit(onSubmit)}>
      <input  {...register("fullName",{minLength:3,required:true})} />
      {errors.fullName && <span>Name Should contain Minimum 3 characters</span>}
      <input {...register("email", { required: true })} />
      {errors.email&& <span>This field is required</span>}
      <input {...register("ShippingAddress",{required:true,minLength:10})}/>
      {errors.ShippingAddress && <span>Add the correct and valid address  and add aleast 10 characters</span>}
     <input type="submit"  />
     
    </form>
  
    </div>

    
  
</>  )
}

export default Checkout




   