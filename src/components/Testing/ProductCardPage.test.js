import React from "react";
import {render,screen} from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import ProductCardPage from "../../pages/ProductCartPage";
import reducer from "../ReduxToolkit/Slice/ProductCartSlice";


const renderStore = (preloadedState) => {
  const store = configureStore({
    reducer: { productCards: reducer },
    preloadedState
  });

  return render(
    <Provider store={store}>
      <ProductCardPage />
    </Provider>
  );
};

describe("ProductCard Page Testing",()=>
{
    test("renders the initial State",()=>
    {
         renderStore({
           productCards: { items: [], loading: true, error: null }
         });
         expect(screen.getByText(/loading/i)).toBeInTheDocument();
    
    })

    test("renders products with list", () => {
    renderStore({
        productCards: {
        items: [
            { id: 1, title: "Shirt", userId: 1, products: [{ id: 101 }], total: 24 },
            { id: 2, title: "Shoe", userId: 2, products: [{ id: 201 }], total: 13 }
        ],
        loading: false,
        error: null
        }
    });

    expect(screen.getByText("Shirt")).toBeInTheDocument();
    expect(screen.getByText("Shoe")).toBeInTheDocument();
    })

    test("renders the error state",()=>
    {
        renderStore({
           productCards: { items: [], loading: true, error: "There is an Error While the fetching card details" }
         });

        expect(screen.getByText("There is an Error While the fetching card details")).toBeInTheDocument();
    })

})