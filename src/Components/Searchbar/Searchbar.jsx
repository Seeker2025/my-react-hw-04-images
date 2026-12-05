import { useState } from "react";
import PropTypes from "prop-types";

import {
                                SearchForm,
                                HeaderSearchbar,
                                SearchFormButton,
                                SearchFormInput,
                                SearchFormButtonLabel
    
} from './Searchbar.styled';

export const Searchbar = (props) => {
    // state ={
    //      value: '',
    // };

    const [ value, setValue ] = useState('');

    const handleChange = (e) => {
        setValue( e.target.value )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(value);
        props.handleSearch(value);
        setValue('');
    }
    
        return (
            <>
            
            <HeaderSearchbar>
                <SearchForm onSubmit={handleSubmit}>
                    
                    <SearchFormButton type="submit" className="button">
                        <SearchFormButtonLabel className="button-label">Search</SearchFormButtonLabel>
                    </SearchFormButton>

                    <SearchFormInput
                    className="input"
                    type="text"
                    autoComplete="off"
                    autoFocus
                    value={value}
                    placeholder="Search images and photos"
                    onChange ={handleChange}
                    />
                    
                </SearchForm>
            </HeaderSearchbar>

            </>
        )
}

Searchbar.propTypes = {
    handleSearch: PropTypes.func.isRequired,
};
