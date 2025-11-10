/**
 * Creates a URL path from a page name
 * @param {string} pageName - The name of the page (e.g., "Home", "Dashboard")
 * @returns {string} - The URL path (e.g., "/home", "/dashboard")
 */
export function createPageUrl(pageName) {
  const pageMap = {
    'Home': '/home',
    'Dashboard': '/dashboard',
    'Rooms': '/rooms',
    'Bookings': '/bookings',
    'Customers': '/customers',
    'Staff': '/staff',
    'Inventory': '/inventory',
    'Reports': '/reports',
    'Payments': '/payments',
    'Feedback': '/feedback',
    'Settings': '/settings',
  };

  return pageMap[pageName] || `/${pageName.toLowerCase()}`;
}


