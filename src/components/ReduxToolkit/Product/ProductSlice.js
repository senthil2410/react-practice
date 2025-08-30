import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProduct = createAsyncThunk(
  "products/fetchProducts",
  async (id=null) => {
    const url=id ?`https://fakestoreapi.com/products/${id}`:
                  "https://fakestoreapi.com/products";
    const response = await axios.get(url);
    return response.data;
  }
);

const productSlice=createSlice(
    {
        name:"products",
        initialState:
        {
            loading:false,
            productList:[],
            product:null,
            error:null
        },
        reducers:{},
        extraReducers:(builder)=>
        {
            builder
             .addCase(fetchProduct.pending,(state)=>
            {
                state.loading=true;
                state.error=null;
            })
            .addCase(fetchProduct.fulfilled,(state,action)=>
            {
                state.loading=false;

               if(Array.isArray(action.payload))
               {
                state.productList=action.payload;
                state.product=null;
               }
               else
               {
                state.product=action.payload;
               }

            })
            .addCase(fetchProduct.rejected,(state,action)=>
            {
                state.loading=false;
                state.error=action.error.message;
            })
        }
    }
)

export default productSlice.reducer;