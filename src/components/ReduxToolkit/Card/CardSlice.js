import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";

const cardAdapter=createEntityAdapter();

const initialState=cardAdapter.getInitialState();

const cardSlice=createSlice(
    {
        name:"cart",
        initialState,
        reducers:
        {
            addItem:cardAdapter.addOne,
            deleteItem:cardAdapter.removeOne,
        }
    }
);

export const {addItem,deleteItem}=cardSlice.actions;

export const cartSelectors=cardAdapter.getSelectors((state)=>state.card);

export const selectItemCount = createSelector(
  [cartSelectors.selectAll],
  (items) => items.length
);
export default cardSlice.reducer;
