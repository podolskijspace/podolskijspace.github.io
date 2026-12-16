export const checkIsAdmin = (email?: string | null) =>
  Boolean(email?.toLowerCase().includes("admin"));
