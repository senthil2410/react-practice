import { useState} from 'react';

const useLocalStorage = ({ key, initialValue }) => {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });

    const saveValue = (newValue) => {
        try {
            setValue(newValue);
            localStorage.setItem(key, JSON.stringify(newValue));
        } catch (err) {
            console.error('There is an error', err);
        }
    };

    return [value, saveValue];
};

export default useLocalStorage;
