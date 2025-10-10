export const validation = (field, value) => {
    switch (field) {
        case 'name':
            if (!value.trim()) {
                return 'Name is Required';
            }
            if (value.length < 5) {
                return 'Name must be atleast 5 characters';
            }
            return '';

        case 'email':
            if (!value) {
                return 'Email is required';
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Invalid email address';
            }
            return '';

        case 'password':
            if (!value) {
                return 'Password is required';
            }
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
            if (!passwordRegex.test(value)) {
                return 'Inavlid password';
            }
            return '';

        case 'phone':
            if (!value) {
                return 'Phone-number required';
            }
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(value)) {
                return 'Phone number should be atleast 10 characters';
            }
            return "";

        default :
           return "";
    }
};
