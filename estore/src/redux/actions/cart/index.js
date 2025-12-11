import * as actionTypes from './types';

export const addCartItems = (data) => async (dispatch) => {
    dispatch(_addCartItems( data ));
}

export const _addCartItems = (data) => ({
    type: actionTypes.ADD_CART_ITEM,
    data
});