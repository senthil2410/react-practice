import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getCardDetails } from '../components/ReduxToolkit/Slice/ProductCartSlice';
import CartItem from '../components/CartItem';


const ProductCardPage = () => {
   const dispatch=useDispatch();
   const{items:cards,loading,error}=useSelector((state)=>state.productCards);

   useEffect(()=>
   {
        dispatch(getCardDetails());
   },[dispatch]);
   
  return (
    <div>
        {loading &&<p>Loading...</p>}
        {error&&<p style={{color:"red"}}>{error}</p>}
         <h1>Product-Card</h1>
        {cards.map((card)=>(
          <CartItem key={card.id} card={card} />
        ))}
      
    </div>
  )
}

export default ProductCardPage
