import * as actionTypes from './types';
import { getLoggedInUser } from "../../../utils/authSession";

export const addCartItems = (data) => async (dispatch) => {
    if (!getLoggedInUser()) {
        return false;
    }
    dispatch(_addCartItems( data ));
    return true;
}

export const _addCartItems = (data) => ({
    type: actionTypes.ADD_CART_ITEM,
    data
});

export const clearCart = () => ({
    type: actionTypes.CLEAR_CART
});

export const updateCartItemQuantity = (id, delta) => ({
    type: actionTypes.UPDATE_CART_ITEM_QUANTITY,
    data: { id, delta }
});

export const removeCartItem = (id) => ({
    type: actionTypes.REMOVE_CART_ITEM,
    data: { id }
});