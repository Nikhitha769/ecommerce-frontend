import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/headphones/300/300.jpg',
    description: 'High-quality wireless headphones with noise cancellation',
    rating: 4.5,
    reviews: 128,
    inStock: true,
  },
  {
    id: 2,
    name: 'Smartphone Case',
    price: 24.99,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/phonecase/300/300.jpg',
    description: 'Durable protective case for smartphones',
    rating: 4.2,
    reviews: 89,
    inStock: true,
  },
  {
    id: 3,
    name: 'USB-C Cable',
    price: 19.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/usbcable/300/300.jpg',
    description: 'Fast charging USB-C cable, 2 meters long',
    rating: 4.7,
    reviews: 234,
    inStock: true,
  },
  {
    id: 4,
    name: 'Laptop Stand',
    price: 49.99,
    category: 'Office',
    image: 'https://picsum.photos/seed/laptopstand/300/300.jpg',
    description: 'Adjustable aluminum laptop stand',
    rating: 4.6,
    reviews: 156,
    inStock: true,
  },
  {
    id: 5,
    name: 'Wireless Mouse',
    price: 34.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/mouse/300/300.jpg',
    description: 'Ergonomic wireless mouse with precision tracking',
    rating: 4.3,
    reviews: 201,
    inStock: false,
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    price: 79.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/speaker/300/300.jpg',
    description: 'Portable Bluetooth speaker with 360° sound',
    rating: 4.8,
    reviews: 312,
    inStock: true,
  },
  {
    id: 7,
    name: 'Desk Lamp',
    price: 39.99,
    category: 'Office',
    image: 'https://picsum.photos/seed/desklamp/300/300.jpg',
    description: 'LED desk lamp with adjustable brightness',
    rating: 4.4,
    reviews: 87,
    inStock: true,
  },
  {
    id: 8,
    name: 'Phone Charger',
    price: 29.99,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/charger/300/300.jpg',
    description: 'Fast wall charger with multiple USB ports',
    rating: 4.1,
    reviews: 145,
    inStock: true,
  },
];

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProducts);
      }, 500);
    });
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    filteredItems: [],
    categories: [],
    loading: false,
    error: null,
    filters: {
      category: 'all',
      priceRange: [0, 1000],
      rating: 0,
      search: '',
    },
    sortBy: 'name',
    sortOrder: 'asc',
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      productSlice.caseReducers.applyFilters(state);
    },
    
    setSorting: (state, action) => {
      const { sortBy, sortOrder } = action.payload;
      state.sortBy = sortBy;
      state.sortOrder = sortOrder;
      productSlice.caseReducers.applySorting(state);
    },
    
    applyFilters: (state) => {
      let filtered = [...state.items];
      
      if (state.filters.category !== 'all') {
        filtered = filtered.filter(product => 
          product.category === state.filters.category
        );
      }
      
      filtered = filtered.filter(product => 
        product.price >= state.filters.priceRange[0] && 
        product.price <= state.filters.priceRange[1]
      );
      
      if (state.filters.rating > 0) {
        filtered = filtered.filter(product => 
          product.rating >= state.filters.rating
        );
      }
      
      if (state.filters.search) {
        const searchLower = state.filters.search.toLowerCase();
        filtered = filtered.filter(product => 
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower)
        );
      }
      
      state.filteredItems = filtered;
      productSlice.caseReducers.applySorting(state);
    },
    
    applySorting: (state) => {
      const { sortBy, sortOrder } = state;
      
      state.filteredItems.sort((a, b) => {
        let comparison = 0;
        
        switch (sortBy) {
          case 'name':
            comparison = a.name.localeCompare(b.name);
            break;
          case 'price':
            comparison = a.price - b.price;
            break;
          case 'rating':
            comparison = a.rating - b.rating;
            break;
          case 'popularity':
            comparison = a.reviews - b.reviews;
            break;
          default:
            comparison = 0;
        }
        
        return sortOrder === 'desc' ? -comparison : comparison;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.categories = ['all', ...new Set(action.payload.map(p => p.category))];
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setFilters, setSorting } = productSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectFilteredProducts = (state) => state.products.filteredItems;
export const selectCategories = (state) => state.products.categories;
export const selectFilters = (state) => state.products.filters;
export const selectLoading = (state) => state.products.loading;
export const selectError = (state) => state.products.error;

export default productSlice.reducer;
