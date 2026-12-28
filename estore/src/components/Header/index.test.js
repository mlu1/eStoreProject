import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import Header from './index';

jest.mock('axios', () => ({
    post: jest.fn()
}));
jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
    useSelector: jest.fn()
}));
jest.mock('react-router-dom', () => ({
    Link: ({ children, to, ...props }) => <a href={to} {...props}>{children}</a>
}), { virtual: true });
jest.mock('../TopMenu', () => () => null);

test('submits sign up details from popup', async () => {
    useDispatch.mockReturnValue(jest.fn());
    useSelector.mockImplementation((selector) => selector({
        cart: { item: [], totalQuantity: 0 },
        product: { products: [] }
    }));
    axios.post.mockResolvedValue({
        data: {
            isError: false,
            data: {
                user: { id: 1, name: 'Jane', email: 'jane@example.com', phone: '123' },
                token: 'jwt-token'
            }
        }
    });

    render(<Header />);
    fireEvent.click(screen.getByText('Sign-up'));

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Jane' } });
    fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '123' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByText('Create account'));

    await waitFor(() => {
        expect(axios.post).toHaveBeenCalledWith(
            'https://estore-api-production.up.railway.app/auth/api/signUp',
            {
                name: 'Jane',
                email: 'jane@example.com',
                phone: '123',
                password: 'secret',
                confirmPassword: 'secret'
            }
        );
    });

    await waitFor(() => {
        expect(screen.getByText('Jane')).toBeTruthy();
    });

    fireEvent.click(screen.getByText('Sign-out'));
    expect(screen.getByText('Sign-in')).toBeTruthy();
    expect(screen.getByText('Sign-up')).toBeTruthy();
});
