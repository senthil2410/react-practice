import React from "react";
import UpdateProduct from "../Backend/UpdateProducts";
import {  MemoryRouter, useNavigate, useParams } from "react-router-dom";
import { fireEvent, screen, waitFor } from "@testing-library/dom";
import { render } from "@testing-library/react";
import axios from "axios";

jest.mock("axios");
jest.mock("react-router-dom",()=>(
{
    ...jest.requireActual("react-router-dom"),
    useNavigate:jest.fn(),
    useParams:jest.fn(),
}));

describe("UpdateProduct Component",()=>
{
    const mockNavigate=jest.fn();

    beforeEach(()=>
    {
        jest.clearAllMocks();

        useNavigate.mockReturnValue(mockNavigate);
        useParams.mockReturnValue({id:123});
    })

    test("renders the input value onChange",()=>
    {
        render(
            <MemoryRouter>
                <UpdateProduct />
            </MemoryRouter>
        )

        const priceInput=screen.getByPlaceholderText("Enter the Price");

        const stockInput=screen.getByPlaceholderText("Enter the Stock");

        fireEvent.change(priceInput,{target:
          { value:'1500'}
        })

         fireEvent.change(stockInput,{target:
          { value:'21'}
        })

        expect(priceInput.value).toBe('1500');
        expect(stockInput.value).toBe('21');
    })

    test("redirect to login if token not found",async()=>
    {
        localStorage.removeItem("token");

        render(
            <MemoryRouter>
                <UpdateProduct />
            </MemoryRouter>
        )

        const form=screen.getByRole("form",{name:/update-product/i});
        fireEvent.submit(form);

        await waitFor(()=>
        {
            expect(mockNavigate).toHaveBeenCalledWith("/login");
        })
    });

    test("renders the update data from from when token is present",async()=>
    {
        localStorage.setItem("token","sampleToken");

        axios.put.mockResolvedValueOnce({data:{success:true}});

        render(
            <MemoryRouter>
                <UpdateProduct />
            </MemoryRouter>
        )

         const priceInput=screen.getByPlaceholderText("Enter the Price");

         const stockInput=screen.getByPlaceholderText("Enter the Stock");

         fireEvent.change(priceInput,{target:
          { value:'2000'}
        })

         fireEvent.change(stockInput,{target:
          { value:'25'}
        })

         const form=screen.getByRole("form",{name:/update-product/i});
         fireEvent.submit(form);

         await waitFor(()=>
        {
            expect(axios.put).toHaveBeenCalledWith(
                "http://localhost:8000/product/updateproduct/123",
                {
                    price:2000,
                    stock:25
                },
                {
                     headers: { Authorization: "Bearer sampleToken" } 
                }
            )
        })

     });

     test("handling axios errors",async()=>
    {
        localStorage.setItem("token","sampleToken");

        const mockError=new Error("Network Error");
        axios.put.mockRejectedValueOnce(mockError);

        console.error=jest.fn();

        render(
            <MemoryRouter>
                <UpdateProduct />
            </MemoryRouter>
        )
        const form=screen.getByRole("form",{name:/update-product/i});
        fireEvent.submit(form);

        await waitFor(()=>
        {
            expect(console.error).toHaveBeenCalledWith(mockError);
        })

    })

})