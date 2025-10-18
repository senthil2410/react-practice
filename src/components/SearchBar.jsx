import React from 'react';

const SearchBar = ({ value, onChange }) => {

return(
    <div>
        <input
            type='text'
            placeholder='Search'
            value={value}
            onChange={(e) => {
                onChange(e.target.value);
            }}
        />
    </div>
)
};

export default SearchBar;