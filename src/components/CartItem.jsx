import React from "react";

const CartItem=({card})=>
{
    return(
        <div>
            <h4>Card-Id{card.id}</h4>
            <p>User {card.userId}</p>
            <p>Total-Products:{card.products.length}</p>
            <p>Price :{card.total}</p>

        </div>
    )
}

export default CartItem;