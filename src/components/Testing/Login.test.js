import React from "react";
import Login from "../../Login";
import AuthContext from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";


jest.mock("react-router-dom",()=>
({
    ...jest.requireActual("react-router-dom"),
    useNavigate:jest.fn(),
    
}));

describe("Login Component",()=>
{
    const mockNavigate=jest.fn();
    const mockLogin=jest.fn ();
    const mockToggleTheme=jest.fn();

    beforeEach(()=>
    {
        jest.clearAllMocks();
        localStorage.clear();
         window.alert = jest.fn();
        useNavigate.mockReturnValue(mockNavigate);
    })

    const context=(authValue,themeValue)=>
    {
        render(
            <AuthContext.Provider value={authValue}>
                <ThemeContext.Provider value={themeValue}>
                    <MemoryRouter>
                        <Login />
                    </MemoryRouter>
                </ThemeContext.Provider>
            </AuthContext.Provider>
        )
    };

    test("Login form with successful auth and theme context",()=>
    {
        mockLogin.mockImplementation((username, password) => {
           const user = { username, role: "admin" };
           localStorage.setItem("user", JSON.stringify(user));
           return true;
        });

        context({login:mockLogin},{theme:"light",toggleTheme:mockToggleTheme});

        const nameInput=screen.getByPlaceholderText(/username/i);

        const passwordInput=screen.getByPlaceholderText(/password/i);

        const loginButton=screen.getByRole("button",{name:/login/i});

        fireEvent.change(nameInput, { target: { value: "admin" } });
        fireEvent.change(passwordInput, { target: { value: "admin737373" } });
        fireEvent.click(loginButton);

        const user = JSON.parse(localStorage.getItem("user"));
        expect(user).toEqual({ username: "admin", role: "admin" });

        expect(mockNavigate).toHaveBeenCalledWith("/dashboard");

    })

    test("return Login form failure",()=>
    {
        window.alert = jest.fn();
        mockLogin.mockReturnValue(false);

        context({login:mockLogin},{theme:"light",toggleTheme:mockToggleTheme});

        const nameInput=screen.getByPlaceholderText(/username/i);

        const passwordInput=screen.getByPlaceholderText(/password/i);

        const loginButton=screen.getByRole("button",{name:/login/i});

        fireEvent.change(nameInput,{target:{value:'wrong'}});
        fireEvent.change(passwordInput,{target:{value:"wrongPassword"}});
        fireEvent.click(loginButton);

        expect(mockLogin).toHaveBeenCalledWith("wrong","wrongPassword");

        const user = JSON.parse(localStorage.getItem("user"));
        expect(user).toBeNull();

        expect(window.alert).toHaveBeenCalledWith("Invalid credientails");

        expect(mockNavigate).not.toHaveBeenCalled();
    })

    test("Returns toggleTheme when button is clicked",()=>
    {
        context(
            {login:mockLogin},
            {theme:"dark",toggleTheme:mockToggleTheme});

        const themeButton=screen.getByRole("button",{name:/theme/i});
        fireEvent.click(themeButton);

        expect(mockToggleTheme).toHaveBeenCalled();

    })
   
})

