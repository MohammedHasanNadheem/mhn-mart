export const roleLabels = { admin: 'Owner / Admin', staff: 'Staff', driver: 'Driver', supplier: 'Supplier', buyer: 'Buyer' };
export const rolePages = {
  admin: ['Dashboard', 'Purchases', 'Sales', 'Stock', 'Parties', 'Reports', 'Admin'],
  staff: ['Dashboard', 'Purchases', 'Sales', 'Stock', 'Parties'],
  driver: ['Dashboard', 'Purchases', 'Stock'],
};
export const canAccess = (role, page) => (rolePages[role] || []).includes(page);
