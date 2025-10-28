import React from "react";
import AppLayout from "../../AppLayout";
import { Outlet } from "react-router-dom";
import { render, screen } from "@testing-library/react";

jest.mock('../Header',()=>()=><div>Header Component</div>);

jest.mock('react-router-dom',()=>
{
    const original=jest.requireActual("react-router-dom");
    return{
        ...original,
        Outlet:jest.fn(()=><div>Outlet </div>)
    }
})

describe("App Layout Components",()=>
{
    test("Renders the header,footer and outlet component",()=>
    {
     render(<AppLayout />);
     expect(screen.getByText('Header Component')).toBeInTheDocument();

     expect(screen.getByText('footer')).toBeInTheDocument();

     expect(screen.getByText('Outlet')).toBeInTheDocument();

    })

})