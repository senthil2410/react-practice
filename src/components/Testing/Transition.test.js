import React from "react";
import Transitionhook from "../Hooks/Transitionhook";
import userEvent from "@testing-library/user-event";
import {  render, screen, waitFor, } from "@testing-library/react";

describe("Transitionhook Component",()=>
{
    test("renders header and input",()=>
    {
        render(<Transitionhook />);
        expect(screen.getByText(/Use Transition/i));
        expect(screen.getByRole("textbox")).toBeInTheDocument();

    });

    test("renders loading state and update lists",async()=>
    {
        render(<Transitionhook />);

        const input=screen.getByPlaceholderText(/enter text/i);
         await userEvent.type(input, "Lap", { delay: 60 });

        const items = await screen.findAllByText("Lap");

        expect(items.length).toBe(1000)

    })
})