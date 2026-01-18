
import { Blog, NewBlog } from '../types';

const API_BASE_URL = 'http://localhost:3001';

const MOCK_INITIAL_DATA: Blog[] = [
  {
    id: 1,
    title: "Future of Fintech: Beyond Digital Banking",
    category: ["FINANCE", "TECH"],
    description: "Exploring how AI and blockchain are reshaping financial services in 2026.",
    date: "2026-01-11T09:12:45.120Z",
    coverImage: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
    content: "The landscape of financial technology is shifting beneath our feet. As we move further into the decade, the convergence of decentralized finance (DeFi) and traditional banking systems is creating a new paradigm for how we store, move, and grow wealth.\n\nKey trends include:\n1. Hyper-personalization through AI\n2. Real-time cross-border settlements\n3. The rise of Central Bank Digital Currencies (CBDCs)\n\nIn this article, we'll dive deep into why these changes matter for the average consumer and the global economy at large."
  },
  {
    id: 2,
    title: "Mastering TanStack Query",
    category: ["DEVELOPMENT", "TECH"],
    description: "Why server state management is the most critical part of modern React apps.",
    date: "2026-02-15T14:30:00.000Z",
    coverImage: "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg",
    content: "Handling data fetching, caching, and synchronization is hard. TanStack Query makes it feel like magic. By abstracting the complex logic of loading states, error handling, and refetching, it allows developers to focus on the UI and business logic.\n\nIn this guide, we explore the query lifecycle and how to optimize your application's performance using staleness and optimistic updates."
  }
];

// Helper to manage local storage fallback
const getLocalBlogs = (): Blog[] => {
  const stored = localStorage.getItem('camonk_blogs');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('camonk_blogs', JSON.stringify(MOCK_INITIAL_DATA));
  return MOCK_INITIAL_DATA;
};

const saveLocalBlog = (blog: Blog) => {
  const blogs = getLocalBlogs();
  const updated = [blog, ...blogs];
  localStorage.setItem('camonk_blogs', JSON.stringify(updated));
  return blog;
};

export const fetchBlogs = async (): Promise<Blog[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/blogs`);
    if (!response.ok) throw new Error('API Error');
    return await response.json();
  } catch (error) {
    console.warn("Backend not found, using local storage fallback.");
    return getLocalBlogs();
  }
};

export const fetchBlogById = async (id: string | number): Promise<Blog> => {
  try {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
    if (!response.ok) throw new Error('API Error');
    return await response.json();
  } catch (error) {
    const blogs = getLocalBlogs();
    const found = blogs.find(b => b.id.toString() === id.toString());
    if (!found) throw new Error('Blog not found');
    return found;
  }
};

export const createBlog = async (blog: NewBlog): Promise<Blog> => {
  const newBlog = {
    ...blog,
    id: Date.now(), // Generate local ID for fallback
    date: new Date().toISOString(),
  };

  try {
    const response = await fetch(`${API_BASE_URL}/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBlog),
    });
    if (!response.ok) throw new Error('API Error');
    return await response.json();
  } catch (error) {
    console.warn("Backend not found, saving to local storage.");
    return saveLocalBlog(newBlog as Blog);
  }
};
