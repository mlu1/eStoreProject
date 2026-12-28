import { fireEvent, render, screen } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import * as actions from '../../redux/actions/product';
import SideBar from './index';

jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
    useSelector: jest.fn()
}));

jest.mock('../../redux/actions/product', () => ({
    getProductCatgories: jest.fn(() => ({ type: 'LOAD_CATEGORIES' })),
    applyFilter: jest.fn(() => ({ type: 'FILTER_PRODUCTS' }))
}));

test('deselecting a subcategory preserves other selected categories', () => {
    const product = {
        categories: [{
            Category: 'Men',
            SubCategory: [{ Id: 3, Name: 'Coats' }, { Id: 2, Name: 'Bags' }]
        }],
        products: []
    };
    useDispatch.mockReturnValue(jest.fn());
    useSelector.mockImplementation(selector => selector({ product }));

    render(<SideBar />);
    const [coats, bags] = screen.getAllByRole('checkbox');
    fireEvent.click(coats);
    fireEvent.click(bags);
    fireEvent.click(bags);

    expect(coats.checked).toBe(true);
    expect(bags.checked).toBe(false);
    expect(actions.applyFilter).toHaveBeenLastCalledWith({ categoryId: [3] }, product);
});
