import { cart } from './index';
import * as actionTypes from '../../actions/cart/types';

test('adds cart item and increments quantity for existing item', () => {
    let state = cart(undefined, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 2, name: 'Product 2', price: 490 }
    });

    expect(state.totalItems).toBe(1);
    expect(state.totalQuantity).toBe(1);
    expect(state.itemPriceTotal).toBe(490);

    state = cart(state, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 2, name: 'Product 2', price: 490, quantity: 2 }
    });

    expect(state.totalItems).toBe(1);
    expect(state.totalQuantity).toBe(3);
    expect(state.item[0].itemtotal).toBe(1470);
    expect(state.itemPriceTotal).toBe(1470);
});

test('clears cart after simulate purchase action', () => {
    const stateWithItems = cart(undefined, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 10, name: 'Product 10', price: 499, quantity: 2 }
    });

    const cleared = cart(stateWithItems, { type: actionTypes.CLEAR_CART });
    expect(cleared).toEqual({
        item: [],
        itemPriceTotal: 0,
        totalItems: 0,
        totalQuantity: 0
    });
});

test('updates cart quantity and removes when decremented to zero', () => {
    let state = cart(undefined, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 4, name: 'Product 4', price: 799, quantity: 2 }
    });

    state = cart(state, {
        type: actionTypes.UPDATE_CART_ITEM_QUANTITY,
        data: { id: 4, delta: -1 }
    });
    expect(state.item[0].quantity).toBe(1);
    expect(state.item[0].itemtotal).toBe(799);

    state = cart(state, {
        type: actionTypes.UPDATE_CART_ITEM_QUANTITY,
        data: { id: 4, delta: -1 }
    });
    expect(state.item).toEqual([]);
    expect(state.totalItems).toBe(0);
    expect(state.totalQuantity).toBe(0);
});

test('removes specific item from cart', () => {
    let state = cart(undefined, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 2, name: 'Product 2', price: 490 }
    });
    state = cart(state, {
        type: actionTypes.ADD_CART_ITEM,
        data: { Id: 10, name: 'Product 10', price: 499 }
    });

    state = cart(state, {
        type: actionTypes.REMOVE_CART_ITEM,
        data: { id: 2 }
    });
    expect(state.item).toHaveLength(1);
    expect(state.item[0].Id).toBe(10);
    expect(state.itemPriceTotal).toBe(499);
});
