// Thin wrapper around localStorage with JSON parsing and safe fallbacks
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const storage = { read, write };

export const KEYS = {
  USERS: 'inkwell_users',
  CURRENT_USER: 'inkwell_current_user',
  BLOGS: 'inkwell_blogs',
};
