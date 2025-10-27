import { act, renderHook } from "@testing-library/react";
import { ThemeContext,ThemeProvider } from "../context/ThemeContext";
import { useContext } from "react";

describe("Theme Context",()=>
{
    test("Toogle Theme",()=>
    {
        const {result}=renderHook(()=>
        
            useContext(ThemeContext),{wrapper:ThemeProvider}
        );

        expect(result.current.theme).toBe("dark");

        act(()=>result.current.toggleTheme());
        expect(result.current.theme).toBe("light");

        act(()=>result.current.toggleTheme());
        expect(result.current.theme).toBe("dark");
    })
})