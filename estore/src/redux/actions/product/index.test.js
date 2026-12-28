import { filterAndSortProducts } from './index';

jest.mock('axios', () => ({}), { virtual: true });

test('filters by category and search text', () => {
    const products = [
        { name: 'Product 2', mainCategory: 'Women', price: 490 },
        { name: 'Product 7', mainCategory: 'Women', price: 699 },
        { name: 'Product 10', mainCategory: 'Kids', price: 499 }
    ];

    const filtered = filterAndSortProducts(products, {
        category: 'Women',
        searchText: '7'
    });

    expect(filtered).toEqual([{ name: 'Product 7', mainCategory: 'Women', price: 699 }]);
});

test('sorts by price low to high', () => {
    const products = [
        { name: 'Product 7', mainCategory: 'Women', price: 699 },
        { name: 'Product 2', mainCategory: 'Women', price: 490 },
        { name: 'Product 10', mainCategory: 'Kids', price: 499 }
    ];

    const sorted = filterAndSortProducts(products, { sortBy: 'PRICE_ASC' });
    expect(sorted.map((item) => item.name)).toEqual(['Product 2', 'Product 10', 'Product 7']);
});
