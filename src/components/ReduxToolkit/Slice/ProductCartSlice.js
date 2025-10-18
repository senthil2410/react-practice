import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProductCard } from "../../../services/productCardService";


export const getCardDetails=createAsyncThunk(
      "products/getCardDetails",async()=>
       {
        const data=await fetchProductCard();
        return data;
        
    });

const productCardSlice=createSlice(
    {
        name:"productcards",
        initialState:{
            items:[],   
            loading:false,
            error:null,  
        },
        extraReducers:(builder)=>
        {
            builder
               .addCase(getCardDetails.pending,(state)=>
            {
                state.loading=true;
            })
            .addCase(getCardDetails.fulfilled,(state,action)=>
            {
                state.loading=false;
                state.items=action.payload.carts;
            })
            .addCase(getCardDetails.rejected,(state,action)=>
            {
                state.loading=false;
                state.error=action.error.message;
            })
        }

    });
    
export default productCardSlice.reducer;