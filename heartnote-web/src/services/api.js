/**
 * services/api.js
 * Reusable API Service Layer for HeartNote Frontend
 */

const API_BASE = '/api';

/**
 * Helper to handle fetch responses and parse errors consistently
 */
async function handleResponse(response) {
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const errorMsg = data?.message || `HTTP error! status: ${response.status}`;
    const error = new Error(errorMsg);
    error.status = response.status;
    error.code = data?.code || 'API_ERROR';
    throw error;
  }

  return data;
}

export const apiService = {
  /**
   * Create a new HeartNote order (includes file uploads)
   * @param {FormData} formData - Multipart form data containing order fields, photos, and video
   * @returns {Promise<{ success: boolean, order_id: string, amount: number, checkout_url: string }>}
   */
  async createOrder(formData) {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      body: formData, // fetch auto-sets the content-type header for FormData with boundary
    });
    return handleResponse(response);
  },

  /**
   * Fetch payment and site generation status for a specific order ID
   * @param {string} orderId
   * @returns {Promise<{ orderId: string, status: string, websiteUrl: string, websiteId: string, productType: string, recipientName: string, fromName: string, generatedAt: string, heroImage: string }>}
   */
  async getPaymentStatus(orderId) {
    const response = await fetch(`${API_BASE}/payment/status/${orderId}`);
    return handleResponse(response);
  },

  /**
   * Register a customer email mapping for an order ID
   * @param {object} payload - { email, orderId, phone, name }
   * @returns {Promise<{ success: boolean }>}
   */
  async registerCustomer(payload) {
    const response = await fetch(`${API_BASE}/customer/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  /**
   * Fetch customer orders by email
   * @param {string} email
   * @returns {Promise<{ customer: object, orders: Array }>}
   */
  async getCustomerOrders(email) {
    const response = await fetch(`${API_BASE}/customer/orders/${encodeURIComponent(email)}`);
    return handleResponse(response);
  },

  /**
   * Fetch specific website/order details and media
   * @param {string} orderId
   * @returns {Promise<{ order: object, media: Array }>}
   */
  async getWebsiteDetails(orderId) {
    const response = await fetch(`${API_BASE}/customer/website/${orderId}`);
    return handleResponse(response);
  },

  /**
   * Update website details and media assets
   * @param {string} orderId
   * @param {FormData} formData
   * @returns {Promise<{ success: boolean, publicUrl: string }>}
   */
  async updateWebsite(orderId, formData) {
    const response = await fetch(`${API_BASE}/customer/website/update/${orderId}`, {
      method: 'POST',
      body: formData,
    });
    return handleResponse(response);
  },

  /**
   * Force regenerate website files on CDN
   * @param {string} orderId
   * @returns {Promise<{ success: boolean, publicUrl: string }>}
   */
  async regenerateWebsite(orderId) {
    const response = await fetch(`${API_BASE}/customer/website/regenerate/${orderId}`, {
      method: 'POST',
    });
    return handleResponse(response);
  },

  /**
   * Soft-delete website from user dashboard
   * @param {string} orderId
   * @returns {Promise<{ success: boolean }>}
   */
  async deleteWebsite(orderId) {
    const response = await fetch(`${API_BASE}/customer/website/${orderId}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  /**
   * Call AI writing assistant for letter personalization
   * @param {object} payload - { category, from_name, to_name, message, language, mood }
   * @returns {Promise<{ letter: string }>}
   */
  async generateAiPersonalization(payload) {
    const response = await fetch(`${API_BASE}/customer/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },
};
