import React from "react";
import { MemoryRouter } from "react-router-dom";
import Header from "../Header";
import { render, screen } from "@testing-library/react";


describe("Header Component",()=>
{
    test("Renders the navigation link",()=>
    {
        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        )

    const productLink=screen.getByRole("link",{name:/go to products/i});

    const signupLink=screen.getByRole("link",{name:/signin/i});

    expect(productLink).toBeInTheDocument();
    expect(signupLink).toBeInTheDocument();

    expect(productLink.getAttribute("href")).toBe("/products");
    expect(signupLink.getAttribute("href")).toBe("/signup");

    })
})