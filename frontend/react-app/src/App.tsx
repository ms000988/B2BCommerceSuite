import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./auth/PrivateRoute";
import AdminRoute from "./auth/AdminRoute";

import Login from "./pages/Login";
import Products from "./pages/Products";
import  AdminDashboard  from "./pages/Admin/AdminDashboard";
import AdminOrders from "./pages/Admin/AdminOrders";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./cart/CartContext";
import CheckoutPage from "./pages/CheckoutPage";
import EditProduct from "./pages/EditProduct";
import AdminUsers from "./pages/Admin/AdminUsers";
import AdminAnalytics from "./pages/Admin/AdminAnalytics";
import PermissionRoute from "./auth/PermissionRoute";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />

          <Route path="/wishlist" element={<Wishlist />} />

          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/admin"
            element={
              <PermissionRoute permission="manage_products">
                <AdminDashboard />
              </PermissionRoute>
            }
          />

          <Route
            path="/admin/orders"
            element={
              <PermissionRoute permission="manage_orders">
                <AdminOrders />
              </PermissionRoute>
            }
          />
          <Route path="/products/:id" element={<ProductDetails />} />
            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <CartPage />
                </PrivateRoute>
              }
            />

          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <CheckoutPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/products/:id"
            element={
              <AdminRoute>
                <EditProduct />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <PermissionRoute permission="manage_users">
                <AdminUsers />
              </PermissionRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <PermissionRoute permission="view_analytics">
                <AdminAnalytics />
              </PermissionRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
