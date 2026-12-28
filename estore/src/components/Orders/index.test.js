import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import Orders from './index';

jest.mock('axios', () => ({
    get: jest.fn()
}));

test('loads and displays my orders', async () => {
    window.localStorage.setItem('authSession', JSON.stringify({
        token: 'jwt-token',
        user: { id: 1, name: 'admin' }
    }));

    axios.get.mockResolvedValue({
        data: {
            isError: false,
            data: [{
                orderId: 3,
                totalItems: 2,
                totalQuantity: 3,
                totalAmount: 1488,
                status: 'SIMULATED_PAID',
                items: [
                    { productId: 2, productName: 'Product 2', unitPrice: 490, quantity: 1, itemTotal: 490 },
                    { productId: 10, productName: 'Product 10', unitPrice: 499, quantity: 2, itemTotal: 998 }
                ]
            }]
        }
    });

    render(<Orders />);

    await waitFor(() => {
        expect(screen.getByText('Order #3')).toBeTruthy();
    });
    expect(screen.getByText('SIMULATED_PAID')).toBeTruthy();
    expect(screen.getByText('Total: $1488.00')).toBeTruthy();
    window.localStorage.removeItem('authSession');
});
