import React from "react";
import { render, screen, fireEvent } from '@testing-library/react';
import FormValidation from "../FormValidation/FormValidation";

var mockSetStoredValue = jest.fn();

jest.mock("../Hooks/localStorage", () => {
  return jest.fn(() => [{ name: "" }, mockSetStoredValue]);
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

    test("updates Input on onChange Events", () => {
    render(<FormValidation />);

    const nameInput = screen.getByPlaceholderText("Enter the name");

    const emailInput = screen.getByPlaceholderText("Enter the email");
    const passwordInput = screen.getByPlaceholderText("Enter the password");
    
    const phoneInput = screen.getByPlaceholderText("Enter the phone-number");

    fireEvent.change(nameInput, { target: { name: "name", value: "Senthil"}});
    fireEvent.change(emailInput, { target: { name: "email", value: "senthil@gmail.com"}});
    fireEvent.change(passwordInput, { target: { name: "password", value: "Senthil@123"}});
    fireEvent.change(phoneInput, { target: { name: "phone", value: "9788234740"}});

    expect(nameInput.value).toBe("Senthil");
    expect(emailInput.value).toBe("senthil@gmail.com");
    expect(passwordInput.value).toBe("Senthil@123");
    expect(phoneInput.value).toBe("9788234740");
  });

  test("validation errors  fields are empty", async () => {
  render(<FormValidation />);

  fireEvent.click(screen.getByRole("button", { name: /submit/i }));

   expect(screen.getByText(/Name is Required/i)).toBeInTheDocument();
   expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
   expect(screen.getByText(/Password is required/i)).toBeInTheDocument();
   expect(screen.getByText(/Phone-number required/i)).toBeInTheDocument();
});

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
        target: { value: "Senthil@123" },
       });
        fireEvent.change(screen.getByPlaceholderText(/enter the phone-number/i), {
        target: { value: "1234567890" },
       });

       window.alert = jest.fn();

       fireEvent.click(screen.getByRole("button", { name: /submit/i }));

       expect(window.alert).toHaveBeenCalledWith("Forms Submitted");

       expect(mockSetStoredValue).toHaveBeenCalledWith({ name: "senthil@gmail.com" });

    })

})