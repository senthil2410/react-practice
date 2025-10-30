import React from "react";
import Axios from "../Axios";
import axios from "axios";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { wait } from "@testing-library/user-event/dist/cjs/utils/index.js";


jest.mock('axios');


describe("Axios Component",()=>
{
    let mockAxiosInstance;
    beforeEach(()=>
    {
        jest.clearAllMocks();
        mockAxiosInstance = {
        get: jest.fn(),
        post: jest.fn(),
        Delete:jest.fn(),
        interceptors: {
        request: { use: jest.fn() },
        response: { use: jest.fn() },
      },
    };

    axios.create.mockReturnValue(mockAxiosInstance);
    })
    afterEach(()=>
    {
     
        jest.clearAllMocks();
    })

    const api_url = 'https://jsonplaceholder.typicode.com/users';

    test("returns the user data",async()=>
    {
        const mockUsers=[{id:1,name:'Senthil',email:"senthil@gmail.com"},
                         {id:2,name:"Kumar",email:"kumar@gmail.com"}];

        axios.get=jest.fn().mockResolvedValue({data:mockUsers});
        render (<Axios api_url={api_url}/>);

        for (const user of mockUsers) {
        expect(await screen.findByText(`Name :${user.name}`)).toBeInTheDocument();
        expect(await screen.findByText(`Email :${user.email}`)).toBeInTheDocument();
        }
    })

    test("returns timeout error when fetching users",async()=>
    {
        jest.useFakeTimers();

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        axios.get=jest.fn(()=>
           new Promise((_,reject)=>
            setTimeout(()=>reject({code:'ECONNABORTED'}),6000)
        ))

        render (<Axios api_url={api_url}/>);

        jest.runAllTimers();

        await waitFor(() => {
           expect(consoleSpy).toHaveBeenCalledWith('Response time over');
        })
        expect(axios.get).toHaveBeenCalledWith(api_url, { timeout: 5000 });

        consoleSpy.mockRestore();
        jest.useRealTimers();

    })

    test("Should show common Error while fetching data",async()=>
    {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

         axios.get.mockRejectedValueOnce(new Error("Error While fetching data"));

        render (<Axios api_url={api_url}/>);

        await waitFor(() => {
          expect(consoleSpy).toHaveBeenCalledWith('Error while Feching the data');
        });

         expect(axios.get).toHaveBeenCalledWith(api_url, { timeout: 5000 });

         consoleSpy.mockRestore();


    })

    test("Should add the users detils",async()=>
    {

         axios.post.mockResolvedValue({ data: { id: 1, name: 'kumar', email: 'kumar@gmail.com' } });
         render(<Axios api_url={api_url} />);

          fireEvent.change(screen.getByPlaceholderText('Enter the user name'), { target: { value: 'kumar' } });
          fireEvent.click(screen.getByText('Add User'));

          await waitFor(() => {
            expect(screen.getByText('Name :kumar')).toBeInTheDocument();
            expect(screen.getByText('Email :kumar@gmail.com')).toBeInTheDocument();
          });

          expect(screen.queryByText('Response time over')).not.toBeInTheDocument();

          expect(axios.post).toHaveBeenCalledWith(api_url,{name:"kumar"},{timeout:5000});

    })

    test("Returns the timeout error when adding users",async ()=>
    {
        jest.useFakeTimers();

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        axios.post=jest.fn(()=>
           new Promise((_,reject)=>
            setTimeout(()=>reject({code:'ECONNABORTED'}),6000)
        ))

        render(<Axios api_url={api_url} />);

        const input = screen.getByPlaceholderText('Enter the user name');
        fireEvent.change(input, { target: { value: 'Senthil' } });

        fireEvent.click(screen.getByText('Add User'));

        jest.runAllTimers();

        await waitFor(() => {
           expect(consoleSpy).toHaveBeenCalledWith('Response time over');
        })
        expect(axios.post).toHaveBeenCalledWith(api_url,{name:"Senthil"}, { timeout: 5000 });

        consoleSpy.mockRestore();
        jest.useRealTimers();

    })

    test("Should show common Error while adding user data",async()=>
    {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

         axios.post.mockRejectedValueOnce(new Error("There is some error while posting the data in url"));

        render (<Axios api_url={api_url}/>);

        const input = screen.getByPlaceholderText('Enter the user name');
        fireEvent.change(input, { target: { value: 'Senthil' } });

        fireEvent.click(screen.getByText('Add User'));

        await waitFor(() => {
          expect(consoleSpy).toHaveBeenCalledWith('There is some error while posting the data in url');
        });

         expect(axios.post).toHaveBeenCalledWith(api_url,{name:"Senthil"},{ timeout: 5000 });

         consoleSpy.mockRestore();

    })

    test("Should delete the user",async()=>
    {
      
        axios.get.mockResolvedValueOnce({data: [{ id: 1, name: 'Senthil', email: 'senthil@gmail.com' }] });

        axios.delete.mockResolvedValueOnce({});

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        render (<Axios api_url={api_url}/>);

        const deleteButton=await screen.findByText('Delete-User');
        fireEvent.click(deleteButton);

        await waitFor(()=>
        {
            expect(consoleSpy).toHaveBeenCalledWith('User data is deleted sucessfully');
        })

        expect(axios.delete).toHaveBeenCalledWith(`${api_url}/1`, { timeout: 1000 });

       consoleSpy.mockRestore();

    })


     test("Returns the timeout error when deleting users",async ()=>
    {
        jest.useFakeTimers();

        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        axios.get.mockResolvedValueOnce({data: [{ id: 1, name: 'Senthil', email: 'senthil@gmail.com' }] });

        axios.delete=jest.fn(()=>
           new Promise((_,reject)=>
            setTimeout(()=>reject({code:'ECONNABORTED'}),1000)
        )) 

        render(<Axios api_url={api_url} />);

        const deleteButton=await screen.findByText('Delete-User');
        fireEvent.click(deleteButton);

        jest.runAllTimers();

        await waitFor(()=>
        {
            expect(consoleSpy).toHaveBeenCalledWith('Response time over');
        })

        expect(axios.delete).toHaveBeenCalledWith(`${api_url}/1`, { timeout: 1000 });

         consoleSpy.mockRestore();
         jest.useRealTimers()

    })
    
    test("Should show common Error while deleting User  data",async()=>
    {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
        axios.get.mockResolvedValueOnce({data: [{ id: 1, name: 'Senthil', email: 'senthil@gmail.com' }] });
        axios.delete.mockRejectedValueOnce(new Error("There is some error while deleting the data in url"));

        render (<Axios api_url={api_url}/>);

        const deleteButton=await screen.findByText('Delete-User');
        fireEvent.click(deleteButton);

         await waitFor(() => {
          expect(consoleSpy).toHaveBeenCalledWith('There is some error while deleting the data in url');
        });

         expect(axios.delete).toHaveBeenCalledWith(`${api_url}/1`, { timeout: 1000 });

         consoleSpy.mockRestore();
        
    })

    test("return successful form submission",async()=>
    {
      
        const mockResponse={
            data:{
                result:{
                    token:"mockToken"
                }
            }
        };

        mockAxiosInstance.post.mockResolvedValueOnce(mockResponse);

        render(<Axios />);

        fireEvent.change(screen.getByPlaceholderText(/enter the email/i),{
            target:{value:"senthil@gmail.com"}
        })

        fireEvent.change(screen.getByPlaceholderText(/enter the password/i),{
            target:{value:"Senthil1@"}
        })

        fireEvent.click(screen.getByRole("button",{name:/login/i}));

        await waitFor(()=>
        {
            expect(mockAxiosInstance.post).toHaveBeenCalledWith("/login",{
                email:"senthil@gmail.com",
                password:"Senthil1@"
            })

        })
        expect(localStorage.getItem("token")).toBe("mockToken");
    })

    test("return failure form submission",async()=>
    {
        mockAxiosInstance.post.mockRejectedValueOnce(new Error("Login failed"));

        render(<Axios />);

        fireEvent.change(screen.getByPlaceholderText(/enter the email/i),{
            target:{value:"senthil@gmail"}
        })

        fireEvent.change(screen.getByPlaceholderText(/enter the password/i),{
            target:{value:"123"}
        })

        fireEvent.click(screen.getByRole("button",{name:/login/i}));

        await waitFor(()=>
       {
        expect(screen.getByTestId('error')).toHaveTextContent("Login Failed");
       })
    });

    test("renders user data  from backend", async () => {
        const user = { _id: "1", name: "Senthil", email: "senthil@gamil.com" };
        
        mockAxiosInstance.get.mockResolvedValue({
            data: { result: { users: [user] } },
        });

        render(<Axios />);

        
        fireEvent.click(screen.getByText("GET-USERS")); 
  
        expect(await screen.findByText("Senthil")).toBeInTheDocument();
        expect(await screen.findByText("senthil@gamil.com")).toBeInTheDocument();
    });

   
    test("return errors if user data fetching fails in backend", async () => {
        const error = new Error("Network Error");

        mockAxiosInstance.get.mockRejectedValue(error);

        const consoleSpy = jest.spyOn(console, "log").mockImplementation();

        render(<Axios/>);

        fireEvent.click(screen.getByText("GET-USERS"));

        await waitFor(() => {
            expect(consoleSpy).toHaveBeenCalledWith("Error", error);
        });

        consoleSpy.mockRestore();
    });

})