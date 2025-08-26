import React from "react";
import { createPortal } from "react-dom";
import "./Modal.css"
const Modal=({isOpen,onClose,children})=>
{
      if(!isOpen)
      {
        return null;
      }

      return createPortal(

        <div className="modalDrop"onClick={onClose}>

            <div className="modalBox" onClick={(e)=>e.stopPropagation()}>
                <button onClick={onClose}>Close</button>
                {children}
            </div>

        </div>,
        document.body
      );
}

export default Modal;