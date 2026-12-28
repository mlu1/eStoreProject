import { fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import * as actions from '../../redux/actions';
import Cart from './index';

jest.mock('axios', () => ({
    post: jest.fn()
}));

jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
    useSelector: jest.fn()
}));

jest.mock('../../redux/actions', () => ({
    clearCart: jest.fn(() => ({ type: 'CLEAR_CART' })),
    updateCartItemQuantity: jest.fn((id, delta) => ({ type: 'UPDATE_CART_ITEM_QUANTITY', data: { id, delta } })),
    removeCartItem: jest.fn((id) => ({ type: 'REMOVE_CART_ITEM', data: { id } }))
}));

test('clears cart when clear cart button is clicked', () => {
    const dispatch = jest.fn();
    useDispatch.mockReturnValue(dispatch);
    useSelector.mockImplementation((selector) => selector({
        cart: {
            item: [{ Id: 2, name: 'Product 2', price: 490, quantity: 1, itemtotal: 490 }],
            itemPriceTotal: 490,
            totalItems: 1,
            totalQuantity: 1
        }
    }));

    render(<Cart />);
    fireEvent.click(screen.getByText('Clear Cart'));

    expect(actions.clearCart).toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalled();
    expect(screen.getByText('Cart cleared.')).toBeTruthy();
});

test('updates quantity and removes an item from cart', () => {
    const dispatch = jest.fn();
    useDispatch.mockReturnValue(dispatch);
    useSelector.mockImplementation((selector) => selector({
        cart: {
            item: [{ Id: 2, name: 'Product 2', price: 490, quantity: 1, itemtotal: 490 }],
            itemPriceTotal: 490,
            totalItems: 1,
            totalQuantity: 1
        }
    }));

    render(<Cart />);
    fireEvent.click(screen.getByText('+'));
    fireEvent.click(screen.getByText('Remove'));

    expect(actions.updateCartItemQuantity).toHaveBeenCalledWith(2, 1);
    expect(actions.removeCartItem).toHaveBeenCalledWith(2);
});
