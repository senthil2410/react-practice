import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Pagination from "../Pagination";

describe("Pagination Component",()=>
{
    test('Does not render if the pagination less than 1 ', () => {
      render(<Pagination currentPage={1} totalPages={1} onPageChange={jest.fn()} />)
      expect(screen.queryByText(/Page 1 of 1/i)).toBeNull();
    })


    test('Renders the Current page of the total pages',()=>{
        render(<Pagination currentPage={2} totalPages={5} onPageChange={jest.fn()}/>)
        expect(screen.getByText(/page 2 of 5/i)).toBeInTheDocument();
    })
   

    test("Clicking the Next Page with onChangeEvent",()=>
    {
        const mockOnPageChange=jest.fn();

        render(<Pagination currentPage={2} totalPages={3} onPageChange={mockOnPageChange}/>)
        fireEvent.click(screen.getByText(/Next page/i))
        expect(mockOnPageChange).toHaveBeenCalledWith(3);
    })

       test("Clicking the Previous Page with onChangeEvent",()=>
     {
        const mockOnPageChange=jest.fn();

        render(<Pagination currentPage={2} totalPages={3} onPageChange={mockOnPageChange}/>)
        fireEvent.click(screen.getByText(/Previous page/i))
        expect(mockOnPageChange).toHaveBeenCalledWith(1);
     })

      test('Next Button is disabled on final Page',()=>
    {

        render(<Pagination currentPage={5} totalPages={5} onPageChange={jest.fn()}/>)
        expect(screen.getByText(/Next Page/i)).toBeDisabled();
    })

    test('Previous Button is disabled on first page',()=>
    {
        render(<Pagination currentPage={1} totalPages={5} onPageChange={jest.fn()}/>)
       expect(screen.getByText(/Previous Page/i)).toBeDisabled();
    })
})


    
    


