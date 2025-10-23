import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar';

test('Serach Component and its onChange Events', () => {
    const handleChange = jest.fn();

    render(<SearchBar value='' onChange={handleChange} />);

    const input = screen.getByPlaceholderText('Search');

    fireEvent.change(input, { target: { value: 'Search the product here' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith('Search the product here');
});
