import { useEffect } from "react";
import { createPortal } from 'react-dom';

import {                        Overlay,
                                ModalWin,
                                Button
} from "./Modal.styled";

const modalRoot = document.querySelector('#modal-root');

export const  Modal = (props) => {

    const handleKeyDown = e =>{
    if(e.key === 'Escape') props.toClose();
}
    
// componentDidMount(){
//     window.addEventListener('keydown', this.handleKeyDown);
// }

// componentWillUnmount(){
//     window.removeEventListener('keydown', this.handleKeyDown);
// }

useEffect(() =>{
    window.addEventListener('keydown', handleKeyDown);

    return () => {
    window.removeEventListener('keydown', handleKeyDown);
  }
}, []);

        const { big, toClose } = props;
        return createPortal(
            <Overlay onClick ={ toClose }>
                <ModalWin onClick={e => e.stopPropagation()}>
                    <img src={big} alt="" />

                        <Button onClick ={ toClose }></Button>
                        
                </ModalWin>
               
            </Overlay>,
            modalRoot,
            
        )
    
} 