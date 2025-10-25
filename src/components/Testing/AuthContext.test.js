import React, { useContext } from 'react';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import AuthContext from '../context/AuthContext';


beforeEach(() => {
     Storage.prototype.getItem=jest.fn();
     Storage.prototype.setItem=jest.fn();
     Storage.prototype.removeItem=jest.fn();
});

describe('AuthContext', () => {
  it('Login in  as Admin', () => 
   {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    const { result } = renderHook(() => useContext(AuthContext), { wrapper });

    act(() => {
      const success = result.current.login('admin', 'admin737373');
      expect(success).toBe(true);
    });

    expect(result.current.user).toEqual({ username: 'admin', role: 'admin' });

    expect(localStorage.setItem).toHaveBeenCalledWith('user',
      JSON.stringify({ username: 'admin', role: 'admin' })
    );
  });
  

  it('Login in as user', () => 
 {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    const { result } = renderHook(() =>useContext(AuthContext), { wrapper });

    act(() => {
      const success = result.current.login('user', 'user737373');
      expect(success).toBe(true);
    });

    expect(result.current.user).toEqual({ username: 'user', role: 'user' });
  });


  it('Wrong Credientails', () => {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    const { result } = renderHook(() => useContext(AuthContext), { wrapper });

    act(() => {
      const success = result.current.login('admin', 'admin73');

      expect(success).toBe(false);
    });

    expect(result.current.user).toBe(null);
  });

  it('Logout', () => {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    const { result } = renderHook(() => useContext(AuthContext), { wrapper });

    
    act(() => {
      result.current.login('user', 'user737373');
    });


    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBe(null);
    expect(localStorage.removeItem).toHaveBeenCalledWith('user');
  });
});
