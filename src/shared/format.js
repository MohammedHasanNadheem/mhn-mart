export const money = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
export const today = new Date().toISOString().slice(0, 10);
