import React from 'react';
import Modal from '../Portals/Modal';
import  ReactDOM from 'react-dom';
import { fireEvent, render, screen } from '@testing-library/react';

jest.spyOn(ReactDOM, 'createPortal').mockImplementation((element) => element);

describe('Modal Component',() => {
    test('return Child Component when Modal is open', () => {
        render(<Modal isOpen={true} onClose={jest.fn()}>Modal Content</Modal>);
        expect(screen.getByText("Modal Content")).toBeInTheDocument();
    });

    test("Does not return the child Component is empty",()=>
    {
         render(<Modal isOpen={false} onClose={jest.fn()}>Close</Modal>);
         expect(screen.queryByText("Close")).not.toBeInTheDocument();
    })

    test("Do not Call the onClose function when inside modal",()=>
    {
         const onClose = jest.fn()
         render(<Modal isOpen={true} onClose={onClose}>Modal Body</Modal>);
         const modalBox = document.querySelector('.modalBox');
         fireEvent.click(modalBox);

         expect(onClose).not.toHaveBeenCalled();
    })

});

