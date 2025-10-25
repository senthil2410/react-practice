import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PostList from '../PostList';

describe('PostList Component', () => {
  const Data= [
    {id: 1,userId: 101,title: 'Chennai',body: 'Chennai rain'},
    {id: 2,userId: 102,title: 'Mumbai',body: 'Mumbai rain'}
  ];

  it('No posts Found', () => {
    render(<PostList posts={[]} onRemove={jest.fn()} />);
    expect(screen.getByText(/No posts Found/i)).toBeInTheDocument();
  });

  it('Table with posts', () => {
    render(<PostList posts={Data} onRemove={jest.fn()} />);
    
    
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Author')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();


    expect(screen.getByText('Chennai')).toBeInTheDocument();
    expect(screen.getByText('Mumbai')).toBeInTheDocument();

    
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(Data.length+1);
  });

  it('onRemove Function with id', () => {
    const onRemoveMock = jest.fn();
    render(<PostList posts={Data} onRemove={onRemoveMock} />);

    const removeButtons = screen.getAllByText('Remove');
    fireEvent.click(removeButtons[1]);

    expect(onRemoveMock).toHaveBeenCalledWith(2);
  });
});
