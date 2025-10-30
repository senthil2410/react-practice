import React from "react";
import {render,screen} from "@testing-library/react";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

describe("Error Boundary",()=>
{

    beforeEach(()=>
    {
        jest.spyOn(console,"error").mockImplementation(()=>{});
    })

    afterEach(()=>
    {
       console.error.mockRestore();
    })

    test("renders the fallbackUi when there is an error",()=>
    {
        const ErrorComponent=()=>
        {
            throw new Error("Error Occured");
        }
        render(
            <ErrorBoundary >
               <ErrorComponent />
            </ErrorBoundary>
        )
        
        expect(screen.getByText("Some thing went wrong")).toBeInTheDocument();

        expect(console.error).toHaveBeenCalled();
    })
    
    test("renders the child component when there is no error",()=>
    {
        const NormalComponent=()=><div>No Error</div>
          render(
            <ErrorBoundary >
               <NormalComponent />
            </ErrorBoundary>
        )

        expect(screen.getByText("No Error")).toBeInTheDocument();

        expect(console.error).not.toHaveBeenCalled();

    })

})