import React, { act } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import PostDashboard from "../../pages/PostDashboardPage";
import { fetchPosts } from "../../services/postService";
import { MemoryRouter, useSearchParams } from "react-router-dom";

jest.mock('../../services/postService');

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: jest.fn(),
}));

jest.mock("../../components/SearchBar", () => ({ onChange, searchTerm }) => (

  <input
    placeholder="Search"
    value={searchTerm}
    onChange={(e) => onChange(e.target.value)}
  />

));


jest.mock("../../components/Pagination", () => ({ currentPage, totalPages, onPageChange }) => (
  <div>
    <button data-testid="prev" onClick={() => onPageChange(currentPage - 1)} >Prev</button>
    <button data-testid="next"  onClick={() => onPageChange(currentPage + 1)} >Next</button>
    <span>Page {currentPage} of  {totalPages}</span>
  </div>
));

jest.mock("../../components/PostList", () => ({ posts, onRemove }) => (
  <div>
    {posts.map(post => (
      <div key={post.id}>
        <span>{post.body}</span>
        <button onClick={() => onRemove(post.id)}>Remove</button>
      </div>
    ))}
  </div>
));



describe("Post Dashboard",()=>
{
     let mockSetSearchParams;
    
    beforeEach(()=>
    {
        jest.clearAllMocks();
        mockSetSearchParams = jest.fn();
        const params = new URLSearchParams("q=&page=1");
        useSearchParams.mockReturnValue([params, mockSetSearchParams]);
     
    })

    test("renders post after sucessful ",async()=>
    {
        fetchPosts.mockResolvedValueOnce({
            posts:[{id:1,userId:2,body:"This post is about cricket"}],
            totalCount:5,
        });

        render(
            <MemoryRouter>
                <PostDashboard />
            </MemoryRouter>
        )

        expect(screen.getByText(/loading/i)).toBeInTheDocument();

        await waitFor(()=>
        {
            expect(screen.getByText("This post is about cricket")).toBeInTheDocument();
        })

        expect(fetchPosts).toHaveBeenCalledWith(1,10,"")
    });

    test("renders error message after failure of post",async()=>
    {
        fetchPosts.mockRejectedValueOnce(new Error("Internal Server Error"));

        render(
            <MemoryRouter>
                <PostDashboard />
            </MemoryRouter>
        )

        expect(screen.queryByText(/loading/i)).toBeInTheDocument();

        await waitFor(()=>
        {
            expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
        })

        await waitFor(()=>
        {
            expect(screen.queryByText("This post is about cricket")).not.toBeInTheDocument();
        })

    })

    test("render serach input and page change", async () => {
     
        render(
        <MemoryRouter>
            <PostDashboard />
        </MemoryRouter>
        );

        await waitFor(() => {
        expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
        });

    
        const input = screen.getByPlaceholderText("Search");

        await act(async () => {
        fireEvent.change(input, { target: { value: "cricket" } });
        });

        await waitFor(() => {
        expect(mockSetSearchParams).toHaveBeenCalledWith({ q: "cricket", page: "1" });
        });
    });

    test("returns pagination  on next page", async () => {

        render(
            <MemoryRouter>
            <PostDashboard />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
        });

        const nextButton = screen.getByTestId("next");

        await act(async () => {
            fireEvent.click(nextButton);
        });

        await waitFor(() => {
            expect(mockSetSearchParams).toHaveBeenCalledWith({ q: "", page: "2" });
        });
    });

     test("returns pagination  on prev page", async () => 
    {
        const mockSetSearchParams = jest.fn();
        const params = new URLSearchParams("q=&page=2"); 
        useSearchParams.mockReturnValue([params, mockSetSearchParams]);

        render(
            <MemoryRouter>
            <PostDashboard />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
        });

        const prevButton = screen.getByTestId("prev");

        await act(async () => {
            fireEvent.click(prevButton);
        });

        await waitFor(() => {
            expect(mockSetSearchParams).toHaveBeenCalledWith({ q: "", page: "1" });
        });
    });

    test("return the updated post after removing the specific post",async()=>
    {
         fetchPosts.mockResolvedValueOnce({
            posts:[{id:1,userId:2,body:"This post is about cricket"}],
            totalCount:5,
        });

         render(
            <MemoryRouter>
            <PostDashboard />
            </MemoryRouter>
        )

        await waitFor(()=>
        {
             expect(screen.queryByText(/This post is about cricket/i)).toBeInTheDocument();
        })

        const removeButton = screen.getByRole("button", { name: /remove/i });
         fireEvent.click(removeButton);


         await waitFor(()=>
        {
             expect(screen.queryByText(/This post is about cricket/i)).not.toBeInTheDocument();
        })
    })

})