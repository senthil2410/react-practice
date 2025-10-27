import React from "react";
import ImageSubmit from "../Uncontrolled/ImageSubmit";
import{render,screen,fireEvent} from "@testing-library/react";

describe("ImageSubmit Component",()=>
{
    beforeEach(()=>
    {
        jest.clearAllMocks();
        jest.spyOn(window,"alert").mockImplementation(()=>{});

    })

    test("return succes when the file is image(jpeg)",()=>
    {
        render(<ImageSubmit />);

        const fileInput=screen.getByLabelText(/upload file/i);

        const mockFile=new File(["sample"],"sample.jpg",{type:"image/jpeg"});

        fireEvent.change(fileInput,{target:{files:[mockFile]}});

        const form=screen.getByRole("form",{hidden:true});
        fireEvent.submit(form);

        expect(window.alert).toHaveBeenCalledWith("File is Submitted Sucessfully");
    })
    

    test("return succes when the file is image(other formats)",()=>
    {
        render(<ImageSubmit />);

        const fileInput=screen.getByLabelText(/upload file/i);

        const mockFile=new File(["sample1"],"sample1.png",{type:"image/png"});

        fireEvent.change(fileInput,{target:{files:[mockFile]}});

        const form=screen.getByRole("form",{hidden:true});
        fireEvent.submit(form);

        expect(window.alert).toHaveBeenCalledWith("Invalid file format");
    })

    test("returns if no file was selected",()=>
    {
        render(<ImageSubmit />);

        const form=screen.getByLabelText("upload-form");
        fireEvent.submit(form);
        
         expect(window.alert).toHaveBeenCalledWith("No File Selected");

    })

})