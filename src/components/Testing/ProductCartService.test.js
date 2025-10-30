import axios from "axios";
import { fetchProductCard } from "../../services/productCardService";

jest.mock("axios");

describe("fetchProductCard Service",()=>
{
    beforeEach(()=>
    {
        jest.clearAllMocks();
    })

    test("renders the productcard data if it is successfull",async()=>
    {
        const mockData={
          id:"1",title:'Electronics',price:443
        }

        axios.get.mockResolvedValueOnce({data:mockData});

        const spy=jest.spyOn(axios,"get");

        const result=await fetchProductCard();
        expect(spy).toHaveBeenCalledWith("https://dummyjson.com/carts");

        expect(result).toEqual(mockData);
        spy.mockRestore();

    })

    test("renders error when fetching productcard data fails",async()=>
    {
        axios.get.mockRejectedValueOnce(new Error("Network Error"));
        const spy=jest.spyOn(axios,"get");

        await expect(fetchProductCard()).rejects.toThrow("Network Error");
        spy.mockRestore();
    })
})