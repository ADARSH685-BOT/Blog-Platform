import { useState, useEffect } from 'react';
import { getSeedData } from '../utils/helpers';

const STORAGE_KEY = 'blog_posts';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      const seedData = getSeedData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      setPosts(seedData);
    } else {
      try {
        setPosts(JSON.parse(rawData));
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
        const seedData = getSeedData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
        setPosts(seedData);
      }
    }
  }, []);

  const savePosts = (newPosts) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
    setPosts(newPosts);
  };

  const getAllPosts = () => {
    return posts;
  };

  const getPostById = (id) => {
    return posts.find(post => post.id === id);
  };

  const createPost = (postObj) => {
    const newPosts = [postObj, ...posts];
    savePosts(newPosts);
  };

  const deletePost = (id) => {
    const newPosts = posts.filter(post => post.id !== id);
    savePosts(newPosts);
  };

  const addComment = (postId, comment) => {
    const newPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [comment, ...post.comments]
        };
      }
      return post;
    });
    savePosts(newPosts);
  };

  const toggleLike = (postId, isAdding) => {
    const newPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: isAdding ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    });
    savePosts(newPosts);
  };

  return {
    posts,
    getAllPosts,
    getPostById,
    createPost,
    deletePost,
    addComment,
    toggleLike
  };
};
