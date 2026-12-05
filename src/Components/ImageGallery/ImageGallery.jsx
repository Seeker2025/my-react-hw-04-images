import { useEffect, useState, useRef } from 'react';

import { 
                                Gallery,
                                ImageGalleryItem,
                                ImageGalleryItemImage,
                                Button,
                                BoxForButton    
        }   from './ImageGallery.styled';

 import { Modal } from '../Modal';

export const ImageGallery = (props) =>{
    // state = {
    //     showModal: false,
    //     bigUrl: '',
    // };

    const [ showModal, setShowModal ] = useState(false);
    const [ bigUrl, setBigUrl ]       = useState('');
    const isFirstRender01             = useRef(true);
    const isFirstRender02             = useRef(true);

   const getImage = e => {
    // this.setState(
    //     { bigUrl: e.target.dataset.largeimg },
    //     () =>{
    //             console.log(this.state.bigUrl)
    //             this.toggleModal()
    //     }
    // );
    setBigUrl(e.target.dataset.largeimg);
    toggleModal();
    };

    useEffect(()=>{
        
        if(isFirstRender01.current){
            isFirstRender01.current = false;
            return;
        }
       console.log(bigUrl);
    }, [bigUrl]);

    const toggleModal = () => {
    // this.setState(({ showModal }) => ({ showModal: !showModal,}),
    // ()=>console.log('showModal:', this.state.showModal)
    //  )
        setShowModal(prevState => !prevState);
    };

    useEffect(()=>{
        
        if(isFirstRender02.current){
            isFirstRender02.current = false;
            return;
        } 
        console.log(showModal);
    }, [showModal]);

        const { arr, toPlusOne, page, totalHits } = props;
    return (
        <>
       
            <Gallery>
                { 
                arr.map(itm=>(
                    <ImageGalleryItem  key = {`${itm.id}${itm.webformatURL}`}>

                                <ImageGalleryItemImage
                                    data-largeimg = {itm.largeImageURL}
                                    src={itm.webformatURL}
                                    alt={
                                        itm.name
                                        ?
                                        itm.name.split(', ')[0]
                                        :
                                        `Unfortunately there's no alt here`
                                        }
                                    onClick={getImage}
                                />  
               
                    </ImageGalleryItem >
        
                ))
                }
            {/* {console.log('length',arr.length)}  */}
            </Gallery> 

        <BoxForButton>            
            {
            Math.ceil(totalHits / 12) > page
            &&
            <Button onClick={toPlusOne}>Next</Button>
            }
        </BoxForButton>     

            {showModal
            &&
            <Modal 
            big =       {bigUrl}
            toClose =   {toggleModal}
            />
            }    
        </>
    )
}
