export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_PRODUCTS: () => API_BASE_URL + "/api/products",
  GET_PRODUCTS_ID: (id) => API_BASE_URL + "/api/products/" + id + "",
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  POST_AUTH_REGISTER: () => API_BASE_URL + "/api/auth/register",
  GET_CART: () => API_BASE_URL + "/api/cart",
  POST_CART: () => API_BASE_URL + "/api/cart",
  DELETE_CART_PRODUCTID: (productId) => API_BASE_URL + "/api/cart/" + productId + "",
  GET_WISHLIST: () => API_BASE_URL + "/api/wishlist",
  POST_WISHLIST: () => API_BASE_URL + "/api/wishlist",
  DELETE_WISHLIST_PRODUCTID: (productId) => API_BASE_URL + "/api/wishlist/" + productId + "",
  GET_ORDERS: () => API_BASE_URL + "/api/orders",
  POST_ORDERS: () => API_BASE_URL + "/api/orders"
};
