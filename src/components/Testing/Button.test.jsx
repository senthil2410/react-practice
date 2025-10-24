import React from 'react'; 
import {render,screen} from "@testing-library/react"
import Button from "../Button";

test('Button is avaiable in the DOM or not',()=>
{
    render(<Button/>)
    const button = screen.getByRole('button', { name: /submit/i });
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
})
 