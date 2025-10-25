import React from "react";
import axios from "axios";
import FilterProducts from "../Backend/FilterProducts"
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

jest.mock("axios");

jest.mock("../Backend/ProductList.jsx", () => ({ products, error }) =>
 (
  <div>
    {error && <span>{error}</span>}
    {products && products.map(product=>(
     <div key={product.id}>
      {product.name}
      </div>)
    )}
    
  </div>
));

afterEach(() => {
  jest.clearAllMocks();
});

describe("Product Filter",()=>
{
    test("Rendering all Input Elements ",()=>
    {
        render(<FilterProducts />)
        expect(screen.getByPlaceholderText("Product Name")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Category")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Min Price")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Max Price")).toBeInTheDocument();
        expect(screen.getByText("Filter")).toBeInTheDocument();
    })

    test("Filter Product  by Name Sucessfull",async()=>
    {
         const mockData= [{ id: 1, name: "Mobile" ,category: "Electronics" }];

         axios.get.mockResolvedValueOnce({
            data:{success:true,products:mockData}
         });

         render(<FilterProducts />)

         fireEvent.change(screen.getByPlaceholderText("Product Name"),{
            target:{value:"Mobile"},
         })

         fireEvent.click(screen.getByText("Filter"));

          await waitFor(() => {
           expect(screen.getByText("Mobile")).toBeInTheDocument();
         });
    
         expect(axios.get).toHaveBeenCalledWith('http://localhost:8000/product/filterproducts',
          {
                params:{name:"Mobile",category:undefined,minPrice:undefined,maxPrice:undefined}
          }
        )

    })

    test("Filter BY Name and Category",async ()=>
    {
       const mockData = [{ id: 2, name: "Laptop", category: "Electronics",price:1700 }];

        axios.get.mockResolvedValueOnce({
          data: { success: true, products: mockData },
        });

        render(<FilterProducts />);

        fireEvent.change(screen.getByPlaceholderText("Product Name"),{
            target: {value: "Laptop"},
        })

        fireEvent.change(screen.getByPlaceholderText("Category"), {
            target: { value: "Electronics" },
        });

        fireEvent.change(screen.getByPlaceholderText("Min Price"),{
          target: { value: "12000" } });
      
        fireEvent.change(screen.getByPlaceholderText("Max Price"),{
          target: { value: "43000" } });
    
        fireEvent.click(screen.getByText("Filter"));

        
         expect(await screen.findByText("Laptop")).toBeInTheDocument();
        

        expect(axios.get).toHaveBeenCalledWith('http://localhost:8000/product/filterproducts',
          {
                params:{name:"Laptop",category:"Electronics",minPrice:12000,maxPrice:43000}
          }
        )

    })

    test("Filter Product (Failure)", async() => 
    {
        axios.get.mockResolvedValueOnce({ data: { success: false, message: "No Products found" } });

        render(<FilterProducts />);

        fireEvent.change(screen.getByPlaceholderText("Product Name"), {
          target: { value: "Charger" },
        });

        fireEvent.click(screen.getByText("Filter"));

        await waitFor(() => {
           expect(screen.getByText("No Products found")).toBeInTheDocument();
        });

    })

      

    test("Filter Product Server Error", async () => 
    {
        axios.get.mockRejectedValueOnce(new Error("Network Error"));

        render(<FilterProducts />);

        fireEvent.change(screen.getByPlaceholderText("Product Name"), {
          target: { value: "Charger" },
        });

        fireEvent.click(screen.getByText("Filter"));

        await waitFor(() => {
         expect(screen.getByText("Internal Server Error")).toBeInTheDocument();
       });
    });
    
})
