import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoApp from '../TodoApp';
import { reducer } from '../TodoApp';


describe('TodoApp', () => {
  let user;

  beforeEach(() => {
    user = userEvent.setup();
    render(<TodoApp />);
  });


  it('add a new todo', async () => {
    const input = screen.getByRole('textbox');

    const addButton = screen.getByRole('button', { name: /add activity/i });

    await user.type(input, 'ADD Todo');
    await user.click(addButton);

    expect(screen.getByText('ADD Todo')).toBeInTheDocument();

  });

  it('toggle the todo ', async () => {
    const input = screen.getByRole('textbox');
    const addButton = screen.getByRole('button', { name: /add activity/i });

    await user.type(input, 'ADD Todo');
    await user.click(addButton);

    const todoItem = screen.getByText('ADD Todo');

    await user.click(todoItem);
    expect(todoItem).toHaveStyle('text-decoration: line-through');

    await user.click(todoItem);

    expect(todoItem).not.toHaveStyle('text-decoration: line-through');
  });


  it('delete a todo item', async () => {
    const input = screen.getByRole('textbox');
    const addButton = screen.getByRole('button', { name: /add activity/i });

    await user.type(input, 'ADD Todo');
    await user.click(addButton);

    const deleteButton = screen.getByRole('button', { name: /delete/i });

    await user.click(deleteButton);

    expect(screen.queryByText('ADD Todo')).not.toBeInTheDocument();
  });
  

  it('Not add a todo item if input is empty', async () => {
    const input = screen.getByRole('textbox');
    const addButton = screen.getByRole('button', { name: /add activity/i });

    await user.click(addButton);

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

    it('should return default in switch case if no action is matching', () => {

    const DefaultAction = { type: 'unknown', todo: 'Default Actions' };
    const initialState = [];

    const result = reducer(initialState, DefaultAction);

    
    expect(result).toEqual(initialState);
  });
});
