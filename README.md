# Advanced E-commerce Frontend

A modern e-commerce frontend built with React, featuring product catalog, shopping cart, user authentication, and responsive design. Demonstrates advanced frontend development skills and modern web practices.

## 🚀 Features

- **Product Catalog**: Browse products with advanced filtering and sorting
- **Interactive Shopping Cart**: Real-time cart updates with localStorage persistence
- **User Authentication**: Complete login/register flow with protected routes
- **Product Search**: Autocomplete search with real-time suggestions
- **Responsive Design**: Optimized for all device sizes
- **Performance Optimizations**: Lazy loading, code splitting, and image optimization
- **State Management**: Redux Toolkit for efficient state handling
- **Modern UI**: Tailwind CSS with custom components

## 🛠️ Technologies

- **React 18** - Modern React with hooks and concurrent features
- **Redux Toolkit** - Efficient state management
- **React Router** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **Axios** - HTTP client for API calls

## 📦 Installation

### Prerequisites

- Node.js 16+ and npm
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd week5-ecommerce-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
week5-ecommerce-frontend/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── common/        # Generic components (Button, Card, Modal)
│   │   ├── Header/        # Navigation header
│   │   ├── Footer/        # Site footer
│   │   ├── ProductCard/   # Product display component
│   │   ├── Cart/          # Shopping cart component
│   │   ├── Search/        # Search bar with autocomplete
│   │   └── ProtectedRoute.jsx # Route protection wrapper
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Landing page
│   │   ├── ProductList.jsx # Product catalog
│   │   ├── CartPage.jsx   # Shopping cart page
│   │   ├── Login.jsx      # User login
│   │   └── Register.jsx   # User registration
│   ├── store/             # Redux store configuration
│   │   ├── store.js       # Main store setup
│   │   ├── cartSlice.js   # Cart state management
│   │   ├── productSlice.js # Product state management
│   │   └── userSlice.js   # User authentication state
│   ├── App.jsx            # Main application component
│   ├── index.css          # Global styles with Tailwind
│   └── main.jsx           # Application entry point
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite build configuration
└── README.md             # This file
```

## 🎯 Core Functionality

### Shopping Cart System
- Add/remove items with quantity controls
- Real-time price calculations
- localStorage persistence
- Tax and shipping calculations
- Promo code support (UI ready)

### Product Management
- Dynamic product catalog with mock data
- Advanced filtering (category, price, rating)
- Multiple sorting options
- Search with autocomplete
- Responsive grid layout

### User Authentication
- Login/register with form validation
- Protected routes implementation
- User session management
- Profile management (ready for expansion)

### Performance Features
- Code splitting with React.lazy()
- Image lazy loading
- Optimized bundle size
- Smooth animations and transitions

## 🎨 Component Architecture

### Reusable Components
- **Button**: Multiple variants (primary, secondary, danger, outline, ghost)
- **Card**: Flexible card component with header, body, footer
- **Modal**: Accessible modal with overlay and escape handling
- **SearchBar**: Autocomplete search with highlighting
- **ProductCard**: Product display with quick add to cart

### State Management
- **Cart Slice**: Manages cart items, totals, and persistence
- **Product Slice**: Handles products, filtering, and sorting
- **User Slice**: Authentication and user data management

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🧪 Testing

The project is structured to support testing. Key areas to test:

- Component rendering and interactions
- Redux state management
- Form validation
- Route protection
- Cart functionality

## 📱 Responsive Design

- **Mobile**: 320px+ - Optimized navigation and product grid
- **Tablet**: 768px+ - Enhanced layout with side-by-side views
- **Desktop**: 1024px+ - Full feature set with optimal spacing

## 🚀 Performance Optimizations

1. **Code Splitting**: Routes are loaded on-demand
2. **Image Optimization**: Lazy loading with proper sizing
3. **State Management**: Efficient Redux patterns
4. **Bundle Analysis**: Optimized dependencies
5. **CSS**: Purged unused Tailwind styles in production

## 🔐 Authentication Flow

1. User navigates to protected route
2. Redirected to login if not authenticated
3. Login validates credentials (mock implementation)
4. User session stored in Redux and localStorage
5. Redirect to intended destination

## 🛒 Shopping Cart Flow

1. User adds products to cart from product cards
2. Cart updates in real-time with Redux
3. Data persists in localStorage
4. Cart page shows detailed breakdown
5. Checkout process (ready for payment integration)

## 🎯 Future Enhancements

- Payment gateway integration
- Product reviews and ratings system
- Wishlist functionality
- Order history tracking
- Admin dashboard
- Product comparison feature
- Advanced analytics
- PWA capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using modern web technologies**
