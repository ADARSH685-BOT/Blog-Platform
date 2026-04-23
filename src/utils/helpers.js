import { v4 as uuidv4 } from 'uuid';

export const generateId = () => {
  return uuidv4();
};

export const calculateReadTime = (text) => {
  const wordsPerMinute = 200; // Average case
  const textLength = text.trim().split(/\s+/).length;
  const readTime = Math.ceil(textLength / wordsPerMinute);
  return readTime;
};

export const formatDate = (isoString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(isoString).toLocaleDateString('en-US', options);
};

export const getSeedData = () => {
  return [
    {
      id: generateId(),
      title: "The Art of Writing Clean Client-Side React Code",
      author: "Adarsh Kumar",
      category: "Tech",
      coverImage: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=1200",
      content: `Writing clean code is essentially communicating to your future self and your colleagues. While working on a completely client-side application, where state might be deeply nested or managed through local persistence, keeping components modular is key. 

One powerful approach is isolating custom hooks. For instance, creating a usePosts hook that handles all localStorage syncing avoids having that logic scattered across different UI building blocks.

Furthermore, decoupling standard helper functions—like UUID generation, reading time calculations, and date formatting—into standalone functions simplifies testing. Even without a formal backend in place, maintaining a strict separation between your view layer and your data management logic drastically reduces code debt and bugs.`,
      date: new Date(Date.now() - 86400000 * 2).toISOString(),
      readTime: calculateReadTime("Writing clean code is essentially communicating to your future self and your colleagues. While working on a completely client-side application, where state might be deeply nested or managed through local persistence, keeping components modular is key. One powerful approach is isolating custom hooks. For instance, creating a usePosts hook that handles all localStorage syncing avoids having that logic scattered across different UI building blocks. Furthermore, decoupling standard helper functions—like UUID generation, reading time calculations, and date formatting—into standalone functions simplifies testing. Even without a formal backend in place, maintaining a strict separation between your view layer and your data management logic drastically reduces code debt and bugs."),
      likes: 12,
      comments: [
        {
          id: generateId(),
          name: "React Developer",
          text: "Absolutely agree with the hook separation part. It has saved me countless times.",
          date: new Date(Date.now() - 3600000 * 4).toISOString()
        }
      ]
    },
    {
      id: generateId(),
      title: "10 Minimalist Desks to Inspire Your Workspace",
      author: "Jane Doe",
      category: "Lifestyle",
      coverImage: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1200",
      content: `A cluttered desk leads to a cluttered mind. Creating a workspace that prioritizes both aesthetics and functionality can drastically improve your output. When choosing a desk, prioritize natural materials—wood and steel tend to age gracefully and provide a sturdy foundation. 

This short post serves as a gentle reminder to organize your immediate physical environment. Take 5 minutes to clear your space today.`,
      date: new Date(Date.now() - 86400000 * 5).toISOString(),
      readTime: calculateReadTime("A cluttered desk leads to a cluttered mind. Creating a workspace that prioritizes both aesthetics and functionality can drastically improve your output. When choosing a desk, prioritize natural materials—wood and steel tend to age gracefully and provide a sturdy foundation. This short post serves as a gentle reminder to organize your immediate physical environment. Take 5 minutes to clear your space today."),
      likes: 45,
      comments: [
        {
          id: generateId(),
          name: "Minimalist Fan",
          text: "I recently switched to a standing desk with just my laptop and a plant. Best decision ever.",
          date: new Date(Date.now() - 3600000 * 24).toISOString()
        },
        {
          id: generateId(),
          name: "Anonymous Worker",
          text: "Short but sweet! Inspiring me to clean up my cables.",
          date: new Date(Date.now() - 3600000 * 48).toISOString()
        }
      ]
    },
    {
      id: generateId(),
      title: "Exploring the Remote Mountains of Patagonia",
      author: "Wanderlust Travels",
      category: "Travel",
      coverImage: "https://images.unsplash.com/photo-1518182170546-076616fdacdc?auto=format&fit=crop&q=80&w=1200",
      content: `Patagonia remains one of the last true frontiers on Earth. With its jagged peaks, sweeping glaciers, and unpredictable weather, it demands respect from any traveler attempting to navigate its terrain.

Our journey started in the small town of El Chaltén, the undisputed trekking capital of Argentina. The air was crisp, and the imposing Fitz Roy massif dominated the skyline. For three days, we hiked through dense forests, across freezing streams, and up grueling moraines. 

One of the most striking elements of Patagonia is the stark isolation. For hours, you might not see another soul, just the guanacos grazing in the distance and the condors circling above. This solitude offers a profound sense of connection with the natural world, stripping away the noise of modern life.

If you ever plan to visit, come prepared for all four seasons in a single afternoon. Layers are your best friend, and endless patience is required when flights and buses are delayed by storms. But when the clouds finally break and the sun grazes the jagged granite towers, every hardship instantly feels worth it.`,
      date: new Date(Date.now() - 86400000 * 10).toISOString(),
      readTime: calculateReadTime(`Patagonia remains one of the last true frontiers on Earth. With its jagged peaks, sweeping glaciers, and unpredictable weather, it demands respect from any traveler attempting to navigate its terrain. Our journey started in the small town of El Chaltén, the undisputed trekking capital of Argentina. The air was crisp, and the imposing Fitz Roy massif dominated the skyline. For three days, we hiked through dense forests, across freezing streams, and up grueling moraines. One of the most striking elements of Patagonia is the stark isolation. For hours, you might not see another soul, just the guanacos grazing in the distance and the condors circling above. This solitude offers a profound sense of connection with the natural world, stripping away the noise of modern life. If you ever plan to visit, come prepared for all four seasons in a single afternoon. Layers are your best friend, and endless patience is required when flights and buses are delayed by storms. But when the clouds finally break and the sun grazes the jagged granite towers, every hardship instantly feels worth it.`),
      likes: 102,
      comments: []
    }
  ];
};
