import reducer, { addUser, editUser, deleteUser } from "../ReduxToolkit/Slice/UserSlice";

describe("User Slice", () => 
{
    let initialState;

    beforeEach(() => {
        initialState = {
        usersDetails: [],
        };
    });

    test("should add  user", () => 
    {
        const user = { id: 1, name: "Senthil" };

        const result = reducer(initialState, addUser(user));

        expect(result.usersDetails).toHaveLength(1);
        expect(result.usersDetails[0]).toEqual(user);
    });

    
    test("should edit a user", () =>
    {
        const editUserName = {usersDetails: [{ id: 1, name: "Kumar" }],};

        const updatedData = { id: 1, user: { name: "Senthil" } };

        const result = reducer(editUserName, editUser(updatedData));
        expect(result.usersDetails).toHaveLength(1);
        expect(result.usersDetails[0]).toEqual({id: 1,name: "Senthil",});
    });


    test("should edit user data only if user id found", () => 
    {
        const editUserName = {usersDetails: [{ id: 1, name: "Kumar" }],};

        const updatedData = { id: 2, user: { name: "Senthil" } };
        const result = reducer(editUserName, editUser(updatedData));
        expect(result).toEqual(editUserName);
    });
    

    test("should delete a user", () => 
    {
        const deleteUserName = { usersDetails: 
        [
            { id: 1, name: "Senthil" },
            { id: 2, name: "Kumar" },
        ],
        };

        const result = reducer(deleteUserName, deleteUser({ id: 1 }));

        expect(result.usersDetails).toHaveLength(1);
        expect(result.usersDetails[0].id).toBe(2);
    });

    test("should delete user data only if user id found", () => 
    {
        const deleteUserName  = {usersDetails: [{ id: 1, name: "Senthil" }],};

        const result = reducer(deleteUserName , deleteUser({ id: 2 }));
        expect(result).toEqual(deleteUserName );
    });
});
