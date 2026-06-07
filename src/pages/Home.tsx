import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, Search, AlertCircle, BarChart3 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { searchProductsAsync, clearResults, setSelectedProduct, clearError } from '../store/slices/productsSlice';
import {
  fetchSupermarketsAsync,
  toggleSupermarket,
  selectAllSupermarkets,
  clearSupermarkets,
} from '../store/slices/supermarketsSlice';
import {
  loadProductComparisonAsync,
  openComparison,
  closeComparison,
} from '../store/slices/comparisonSlice';
import { SearchBar } from '../components/search/SearchBar';
import { SupermarketFilter } from '../components/filters/SupermarketFilter';
import { ProductGrid } from '../components/products/ProductGrid';
import { ComparisonModal } from '../components/comparison/ComparisonModal';
import { ComparisonView } from '../components/comparison/ComparisonView';
import { Product } from '../types';

type ViewMode = 'search' | 'comparison';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { results, loading, error: searchError } = useAppSelector((state) => state.products);
  const { list: supermarkets } = useAppSelector((state) => state.supermarkets);
  const {
    isModalOpen,
    comparisonData,
    loading: comparisonLoading,
    error: comparisonError,
  } = useAppSelector((state) => state.comparison);

  const [view, setView] = useState<ViewMode>('search');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }
    // Pull the canonical supermarket list from the back-end on first load.
    dispatch(fetchSupermarketsAsync());
  }, [isAuthenticated, navigate, dispatch]);

  const handleSearch = (keyword: string) => {
    dispatch(searchProductsAsync({ keyword }));
  };

  const handleClearResults = () => {
    dispatch(clearResults());
  };

  const handleCompare = async (product: Product) => {
    // Open the modal immediately with the product's prices (UX feels snappy)
    // then upgrade it with the canonical comparison payload from the
    // back-end once that round-trip resolves.
    dispatch(openComparison({ product }));
    dispatch(setSelectedProduct(product));
    const action = await dispatch(loadProductComparisonAsync(product.id));
    if (loadProductComparisonAsync.fulfilled.match(action)) {
      // openComparison will overwrite comparisonData — call it again with the data
      dispatch(openComparison({ data: action.payload }));
    }
  };

  const handleCloseModal = () => {
    dispatch(closeComparison());
    dispatch(setSelectedProduct(null));
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800">PriceScout</span>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-700">Welcome, {user?.name || 'User'}</p>
                <p className="text-xs text-slate-500">{user?.email || 'user@example.com'}</p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Compare Prices Across Supermarkets
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Find the best deals on groceries by comparing prices from top supermarkets in your area.
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setView('search')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                view === 'search'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Search className="w-4 h-4 inline-block mr-1" />
              Search
            </button>
            <button
              onClick={() => setView('comparison')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                view === 'comparison'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline-block mr-1" />
              Full Comparison
            </button>
          </div>
        </div>

        {view === 'search' ? (
          <>
            {/* Search Section */}
            <div className="mb-8">
              <SearchBar onSearch={handleSearch} loading={loading} />
            </div>

            {/* Supermarket Filter */}
            <div className="mb-8">
              <SupermarketFilter
                supermarkets={supermarkets}
                selected={[]}
                onToggle={(id) => dispatch(toggleSupermarket(id))}
                onSelectAll={() => dispatch(selectAllSupermarkets())}
                onClearAll={() => dispatch(clearSupermarkets())}
              />
            </div>

            {/* Error banner */}
            {searchError && (
              <div
                role="alert"
                className="flex items-center justify-between bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="text-red-700">{searchError}</span>
                </div>
                <button
                  onClick={() => dispatch(clearError())}
                  className="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Results Section */}
            <div>
              {results.length > 0 && (
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Search Results
                    <span className="ml-2 text-slate-400 font-normal">
                      ({results.length} product{results.length !== 1 ? 's' : ''})
                    </span>
                  </h2>
                  <button
                    onClick={handleClearResults}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Clear Results
                  </button>
                </div>
              )}

              <ProductGrid
                products={results}
                supermarkets={supermarkets}
                selectedSupermarkets={[]}
                loading={loading}
                onCompare={handleCompare}
              />
            </div>

            {!loading && results.length === 0 && !searchError && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-blue-100 flex items-center justify-center">
                  <Search className="w-12 h-12 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Start Searching</h3>
                <p className="text-slate-500 max-w-md mx-auto">
                  Enter a product name above to compare prices across different supermarkets. Try
                  searching for "rice", "coca cola", or "whole milk".
                </p>
              </div>
            )}
          </>
        ) : (
          /* Full-comparison view: pulls the entire catalogue's best-price
             sheet from /api/comparison in a single round trip. */
          <ComparisonView supermarkets={supermarkets} onCompare={handleCompare} />
        )}

        {comparisonError && (
          <div
            role="alert"
            className="fixed bottom-6 right-6 max-w-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3 shadow-lg"
          >
            <p className="text-sm text-red-700">{comparisonError}</p>
          </div>
        )}
      </main>

      <ComparisonModal
        product={null}
        comparison={comparisonData}
        supermarkets={supermarkets}
        isOpen={isModalOpen}
        loading={comparisonLoading}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Home;
