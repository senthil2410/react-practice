import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LoginForm from "../FormIk/LoginForm";

describe("Formik Component",()=>
{
    test("return error for invalid  inputs",async()=>
    {
        render(<LoginForm />);

        const button=screen.getByRole("button",{name:/login/i});
        fireEvent.click(button);

        expect(await screen.findByText("Email is Required")).toBeInTheDocument();

        expect(await screen.findByText("Password is Required")).toBeInTheDocument();
        
        fireEvent.change(screen.getByPlaceholderText("Enter the email"),
           {target:{value:"senthil@gamil"}});

        fireEvent.change(screen.getByPlaceholderText("Enter the password"),
           {target:{value:"123"}});

        fireEvent.click(button);

        expect(await screen.findByText("Invalid Email Format")).toBeInTheDocument();
        expect(await screen.findByText("Invalid Password Format")).toBeInTheDocument();
        
    })

    test("render the sucessful submit",async()=>
    {
        render(<LoginForm />);
        
        fireEvent.change(screen.getByPlaceholderText("Enter the email"),
           {target:{value:"senthil@gmail.com"}});

        fireEvent.change(screen.getByPlaceholderText("Enter the password"),
           {target:{value:"Senthil@123"}});

        const button=screen.getByRole("button",{name:/login/i});

         window.alert=jest.fn();
        fireEvent.click(button);

        await waitFor(()=>
            expect(window.alert).toHaveBeenCalledWith("senthil@gmail.com logged in")
        )

    });

});