import { useState, useEffect } from 'react';

import { Searchbar    } from '../Searchbar';
import { ImageGallery } from '../ImageGallery';
import { ErrorMessage } from '../ErrorMessage';
import { Loader       } from '../Loader';

import axios from 'axios';

const key =      '51186890-e1c8ef6e5ef4b08950db17a2f';
const BASE_URL = 'https://pixabay.com/api/';
const hor =      'horizontal';

export const ImageFinder = () => {

      // state ={
      //     img: [],
      //     search: '',
      //     page: 1,
      //     spinner: false,
      //     total: null,
      //     totalHits: null
      //     };

const [ page, setPage ]       = useState(1);
const [ search, setSearch ]   = useState('');
const [ img, setImg ]         = useState([]);
const [ spinner, setSpinner ] = useState(false);
const [ total, setTotal ]     = useState(null);
const [ totalHits, setHits ]  = useState(null);

  const toPlusOne = () => {
  setPage( prevState => prevState + 1 )
  }

  useEffect(()=>{
  console.log(page);
  }, [page])

  // componentDidUpdate(prevProps, prevState){

  //   console.log(this.state.search);
  //   console.log(this.state.page);

  //    if(prevState.search  !== this.state.search 
  //                     ||
  //       prevState.page    !== this.state.page
  //     ){
  //       const item = this.state.search;
  //       const page = this.state.page;
  //       this.getAPIdata( page, item);
  //    }
  //   }

  useEffect(() =>{
      if (!search.trim()) return;
  console.log( search );
  console.log( page );
  getAPIdata( page, search );
  }, [ page, search ])

  async function getAPIdata(onePage, item){
    try{
  await axios.get( BASE_URL, {
                                params: {
                                              q: item,
                                              key,
                                              image_type: 'photo',
                                              orientation: hor,
                                              page: onePage,
                                              per_page: 12,
                                        },     
                              })
        .then(response => {
          console.log(response.data)
            
          const { hits, total, totalHits } = response.data;
          console.log(hits, total);
          // console.log(hits[0].webformatURL);

          console.log('TOTAL FROM API:', total);
          console.log('HITS FROM API:', hits);

          // this.setState(prevState => ({
          // img: [...prevState.img, ...hits],
          // spinner: false,
          // total,
          // totalHits
          //}),
          //() => console.log('total:', this.state.total)
          //);
          setImg(prevImg => [...prevImg, ...hits]);
          setSpinner(false);
          setTotal(total);
          setHits(totalHits);
        });
      }
                        catch(error){
                        console.log(error);
                        // this.setState({ spinner: false })
                        setSpinner(false);
      }
}

const handleSearch = search =>  {
                            // this.setState({
                            // search,
                            // img: [],
                            // page: 1,
                            // spinner: true, 
                            // total: 1,
                            // })
                            setSearch(search);
                            setImg([]);
                            setPage(1);
                            setSpinner(true);
                            setTotal(null);

}

    return (
          <div>
                  <Searchbar handleSearch = {handleSearch}/>
                 
                  {  spinner && <Loader/>
                   
                          }
                  {!!img.length
                  && 
                  <ImageGallery 
                  arr=        {img}
                  toPlusOne=  {toPlusOne}
                  page =      {page}
                  totalHits = {totalHits}
                  />
                  }

                  {
                  (total === 0)
                  &&
                  <ErrorMessage>This is ErrorMessage</ErrorMessage>
                  }

            </div>
          );
           
}