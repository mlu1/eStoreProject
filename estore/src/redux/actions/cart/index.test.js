import { addCartItems } from './index';

jest.mock('../../../utils/authSession', () => ({
    getLoggedInUser: jest.fn()
}));

const { getLoggedInUser } = require('../../../utils/authSession');

test('prevents add to cart when user is not logged in', async () => {
    getLoggedInUser.mockReturnValue(null);
    const dispatch = jest.fn();

    const wasAdded = await addCartItems({ Id: 2, price: 490 })(dispatch);

    expect(wasAdded).toBe(false);
    expect(dispatch).not.toHaveBeenCalled();
});

test('adds to cart when user is logged in', async () => {
    getLoggedInUser.mockReturnValue({ id: 1, email: 'admin@1soraya.com' });
    const dispatch = jest.fn();

    const wasAdded = await addCartItems({ Id: 2, price: 490 })(dispatch);

    expect(wasAdded).toBe(true);
    expect(dispatch).toHaveBeenCalledWith({
        type: 'ADD_CART_ITEM',
        data: { Id: 2, price: 490 }
    });
});
