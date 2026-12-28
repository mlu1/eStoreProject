import * as actionTypes from "../../actions/cart/types";

const initialState = {
    item: [],
    itemPriceTotal: 0,
    totalItems: 0,
    totalQuantity: 0
}

const buildCartState = (items) => ({
    item: items,
    itemPriceTotal: items.reduce((sum, current) => sum + current.itemtotal, 0),
    totalItems: items.length,
    totalQuantity: items.reduce((sum, current) => sum + current.quantity, 0)
});

export const cart = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.ADD_CART_ITEM: {
            const incomingQuantity = action.data.quantity || 1;
            const itemIndex = state.item.findIndex((x) => x.Id === action.data.Id);
            const updatedItems = [...state.item];

            if (itemIndex >= 0) {
                const currentItem = updatedItems[itemIndex];
                const quantity = currentItem.quantity + incomingQuantity;
                updatedItems[itemIndex] = {
                    ...currentItem,
                    quantity,
                    itemtotal: currentItem.price * quantity
                };
            } else {
                updatedItems.push({
                    ...action.data,
                    quantity: incomingQuantity,
                    itemtotal: action.data.price * incomingQuantity
                });
            }

            return {
                ...state,
                ...buildCartState(updatedItems)
            };
        }

        case actionTypes.CLEAR_CART:
            return initialState;

        case actionTypes.UPDATE_CART_ITEM_QUANTITY: {
            const { id, delta } = action.data;
            const updatedItems = state.item
                .map((item) => {
                    if (item.Id !== id) {
                        return item;
                    }

                    const quantity = item.quantity + delta;
                    if (quantity <= 0) {
                        return null;
                    }

                    return {
                        ...item,
                        quantity,
                        itemtotal: item.price * quantity
                    };
                })
                .filter(Boolean);

            return {
                ...state,
                ...buildCartState(updatedItems)
            };
        }

        case actionTypes.REMOVE_CART_ITEM: {
            const updatedItems = state.item.filter((item) => item.Id !== action.data.id);
            return {
                ...state,
                ...buildCartState(updatedItems)
            };
        }

        default:
            return state;

    }


}