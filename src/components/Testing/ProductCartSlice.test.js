import reducer,{ getCardDetails } from "../ReduxToolkit/Slice/ProductCartSlice";
import { fetchProductCard } from "../../services/productCardService";

jest.mock("../../services/productCardService");

describe("productCard Slice ",()=>
{
    const initialState={
        items:[],
        loading:false,
        error:null
    };

    test("should handle pending state",()=>
    {
        const action={type:getCardDetails.pending.type};
        const state=reducer(initialState,action);

        expect(state.loading).toBe(true);
        expect(state.error).toBe(null);
    });

    test("should handle fulfilled state",()=>
    {
        const mockData={carts:{id:1,title:"Mobile"}};

         const action={type:getCardDetails.fulfilled.type,
                       payload:mockData};
         const state=reducer(initialState,action);

         expect(state.loading).toBe(false);
         expect(state.items).toEqual(mockData.carts)
    })

    test("should handle the rejected state",()=>
    {
        const action={type:getCardDetails.rejected.type,
                      error:{message:"Error While fetching post data"}}

        const state=reducer(initialState,action);
        
        expect(state.loading).toBe(false);
        expect(state.error).toBe("Error While fetching post data")

    })

    test("should handle async thunk dispatch",async()=>
    {
        const mockData=[{id:1,title:"Mobile"}];

        fetchProductCard.mockResolvedValueOnce(mockData);

        const dispatch=jest.fn();
        const thunkfunction=getCardDetails();

        await thunkfunction(dispatch,()=>initialState);

        expect(dispatch).toHaveBeenCalledWith(
            expect.objectContaining({type:getCardDetails.pending.type})
        );
        expect(dispatch).toHaveBeenCalledWith(
            expect.objectContaining({type:getCardDetails.fulfilled.type,payload:mockData})
        )
    })   
})