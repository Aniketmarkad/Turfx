export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verify-email',
  CUSTOMER_DASHBOARD: '/customer/dashboard',
  OWNER_DASHBOARD: '/owner/dashboard',
};

/** Must match the backend Role enum exactly. */
export const ROLES = {
  CUSTOMER: 'CUSTOMER',
  OWNER: 'OWNER',
};

const DASHBOARD_BY_ROLE = {
  [ROLES.CUSTOMER]: ROUTES.CUSTOMER_DASHBOARD,
  [ROLES.OWNER]: ROUTES.OWNER_DASHBOARD,
};

export const isKnownRole = (role) => Object.prototype.hasOwnProperty.call(DASHBOARD_BY_ROLE, role);
export const dashboardPathForRole = (role) => DASHBOARD_BY_ROLE[role] ?? ROUTES.HOME;
