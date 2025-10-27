import React from "react";
import useFetch from "../Hooks/Fetch";
import SearchProduct from "../Hooks/SearchProduct";
import { fireEvent, render,screen, waitFor} from "@testing-library/react";


jest.mock("../Hooks/Fetch");

const mockData=[
    {id:1,title:"Laptop",description:'Acer Laptop'},
    {id:2,title:"Television",description:'Sony Tv'}
]

describe("Filter Product Component",()=>
{

    test("Renders the fetched product data sucessfully",async()=>
    {
         useFetch.mockReturnValue({data:mockData});

         render(<SearchProduct />);

         expect (await screen.findByText("Laptop")).toBeInTheDocument();
         expect(await screen.findByText("Television")).toBeInTheDocument();

    })

    test("Render the Product based on Search Input",async()=>
    {
        useFetch.mockReturnValue({data:mockData});

        render(<SearchProduct />);

               
        const  input=screen.getByPlaceholderText("Search the Product") ;
        
        fireEvent.change(input,{target:{value:"Laptop"}});

        await waitFor(()=>
        {
            expect(screen.getByText("Laptop")).toBeInTheDocument();
            expect(screen.queryByText("Television")).toBeNull();
        })
    })

    test("Renders no Product when No Product Data Found",async()=>
    {

        useFetch.mockReturnValue({data:[]});

        render (<SearchProduct />);

        await waitFor(()=>
        {
            expect(screen.getByText("No Product data not found")).toBeInTheDocument();
        })

    })

})