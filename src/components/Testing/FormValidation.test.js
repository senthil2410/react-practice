import React from "react";
import { render, screen, fireEvent } from '@testing-library/react';
import FormValidation from "../FormValidation/FormValidation";

const setStoredValueMock = jest.fn();

jest.mock("../Hooks/localStorage", () => {
  return jest.fn(() => [{ name: "" }, setStoredValueMock]);
})

describe("Form validaion",()=>
{
    beforeEach(()=>
    {
        jest.clearAllMocks();
    })

    test('renders all input fields', () => 
    {
    render(<FormValidation />);

    expect(screen.getByPlaceholderText(/enter the name/i)).toBeInTheDocument();

    expect(screen.getByPlaceholderText(/enter the email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter the password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter the phone-number/i)).toBeInTheDocument();
    })

    test("Form Submission (success)",()=>
    {
       render(<FormValidation />);

        fireEvent.change(screen.getByPlaceholderText(/enter the name/i), {
        target: { value: "Senthil" },
       });
        fireEvent.change(screen.getByPlaceholderText(/enter the email/i), {
        target: { value: "senthil@gmail.com" },
       });
        fireEvent.change(screen.getByPlaceholderText(/enter the password/i), {
        target: { value: "senthil@123" },
       });
        fireEvent.change(screen.getByPlaceholderText(/enter the phone-number/i), {
        target: { value: "1234567890" },
       });

       window.alert = jest.fn();

       fireEvent.click(screen.getByRole("button", { name: /submit/i }));

       expect(window.alert).toHaveBeenCalledWith("Forms Submittted");

       expect(setStoredValueMock).toHaveBeenCalledWith({ name: "senthil@gmail.com" });

    })

})