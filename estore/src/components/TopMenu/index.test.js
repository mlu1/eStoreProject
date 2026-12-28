import { fireEvent, render, screen } from '@testing-library/react';
import { useDispatch, useSelector } from 'react-redux';
import TopMenu from './index';

const mockNavigate = jest.fn();

jest.mock('react-redux', () => ({
    useDispatch: jest.fn(),
    useSelector: jest.fn()
}));

jest.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate
}), { virtual: true });

test('accessories and kids menu filters exact products and home resets', () => {
    const dispatch = jest.fn();
    const products = [
        { imageSrc: 'https://estore-api-production.up.railway.app/Upload/img/shop/shop-2.jpg' },
        { imageSrc: 'https://estore-api-production.up.railway.app/Upload/img/shop/shop-7.jpg' },
        { imageSrc: 'https://estore-api-production.up.railway.app/Upload/img/shop/shop-8.jpg' },
        { imageSrc: 'https://estore-api-production.up.railway.app/Upload/img/shop/shop-10.jpg' },
        { imageSrc: 'https://estore-api-production.up.railway.app/Upload/img/shop/shop-5.jpg' }
    ];

    useDispatch.mockReturnValue(dispatch);
    mockNavigate.mockClear();
    useSelector.mockImplementation((selector) => selector({
        topMenu: ['Home', 'Kids', 'Accesories'],
        product: { products }
    }));

    render(<TopMenu />);

    fireEvent.click(screen.getByText('Accesories'));
    const accessoriesAction = dispatch.mock.calls[dispatch.mock.calls.length - 1][0];
    expect(accessoriesAction.type).toBe('FILTER_PRODUCT');
    expect(accessoriesAction.data.map((item) => item.imageSrc)).toEqual([
        'https://estore-api-production.up.railway.app/Upload/img/shop/shop-2.jpg',
        'https://estore-api-production.up.railway.app/Upload/img/shop/shop-7.jpg',
        'https://estore-api-production.up.railway.app/Upload/img/shop/shop-8.jpg'
    ]);

    fireEvent.click(screen.getByText('Kids'));
    const kidsAction = dispatch.mock.calls[dispatch.mock.calls.length - 1][0];
    expect(kidsAction.type).toBe('FILTER_PRODUCT');
    expect(kidsAction.data.map((item) => item.imageSrc)).toEqual([
        'https://estore-api-production.up.railway.app/Upload/img/shop/shop-10.jpg'
    ]);

    fireEvent.click(screen.getByText('Home'));
    const homeAction = dispatch.mock.calls[dispatch.mock.calls.length - 1][0];
    expect(homeAction.type).toBe('FILTER_PRODUCT');
    expect(homeAction.data).toEqual(products);
    expect(mockNavigate).toHaveBeenCalledWith('/');
});
