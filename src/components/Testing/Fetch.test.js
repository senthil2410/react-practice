import React from "react";
import axios from "axios";
import useFetch from "../Hooks/Fetch";
import { renderHook, waitFor } from "@testing-library/react";

jest.mock("axios");


describe("useFetch hook",()=>
{
    test("Sucessful Result without id",async()=>
    {
        const mockData={id:1,name:"Senthil"};

        axios.mockResolvedValueOnce({data:mockData});

        const {result}=renderHook(()=>useFetch("https://fake.com"));
        expect(result.current.data).toBe(null);
        expect(result.current.error).toBe(null);

        await waitFor(()=>
        {
            expect(axios).toHaveBeenCalledWith("https://fake.com");
            expect(result.current.data).toEqual(mockData);
            expect(result.current.error).toBe(null);
        })

    })

      test("Sucessful Result with id",async()=>
    {
        const mockData={id:2,name:"Senthil"};
        const id=2;

        axios.mockResolvedValueOnce({data:mockData});

        const {result}=renderHook(()=>useFetch("https://fake.com",id));
        expect(result.current.data).toBe(null);
        expect(result.current.error).toBe(null);

        await waitFor(()=>
        {
            expect(axios).toHaveBeenCalledWith(`https://fake.com/${id}`);
            expect(result.current.data).toEqual(mockData);
            expect(result.current.error).toBe(null);
        })

    })
    test("Handling API Errors",async()=>
    {
        axios.mockRejectedValueOnce(new Error("There is some error in api "));

        const {result}=renderHook(()=>useFetch("https://fake.com"));

        expect(result.current.data).toBe(null);
        expect(result.current.error).toBe(null);

        await waitFor(()=>
        {
           expect(result.current.error).toBe("There is some error in api ");
           expect(result.current.data).toBe(null);
        })
    })
})