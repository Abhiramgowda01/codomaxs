import { createContext, useContext, useEffect, useState } from 'react';
import { storage, KEYS } from '../utils/storage';
import { SEED_BLOGS } from '../data/seedBlogs';

const BlogContext = createContext(null);

const makeId = () => `blog-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const existing = storage.read(KEYS.BLOGS, null);
    if (existing === null) {
      storage.write(KEYS.BLOGS, SEED_BLOGS);
      setBlogs(SEED_BLOGS);
    } else {
      setBlogs(existing);
    }
  }, []);

  const persist = (next) => {
    setBlogs(next);
    storage.write(KEYS.BLOGS, next);
  };

  const addBlog = (blog) => {
    const newBlog = {
      ...blog,
      id: makeId(),
      date: new Date().toISOString().slice(0, 10),
    };
    persist([newBlog, ...blogs]);
    return newBlog;
  };

  const updateBlog = (id, updates) => {
    persist(blogs.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  };

  const deleteBlog = (id) => {
    persist(blogs.filter((b) => b.id !== id));
  };

  const getBlogById = (id) => blogs.find((b) => b.id === id);

  const getPublishedBlogs = () => blogs.filter((b) => b.status === 'published');

  const getUserBlogs = (email) => blogs.filter((b) => b.authorEmail === email);

  return (
    <BlogContext.Provider
      value={{ blogs, addBlog, updateBlog, deleteBlog, getBlogById, getPublishedBlogs, getUserBlogs }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export const useBlogs = () => useContext(BlogContext);
