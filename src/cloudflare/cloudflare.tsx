import { useState } from 'react';

type SearchImage = {
  id: string;
  alt: string;
  image: string;
};

const getImages = async (query: string) => {
  const url = `https://noisy-cell-af94.traian.workers.dev`;
  const response = await fetch(url, {
    method: 'POST',
    body: JSON.stringify({ query }),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};

export const CloudflareWorkers = () => {
  const [query, setQuery] = useState('guitar');
  const [images, setImages] = useState<SearchImage[]>([]);

  const searchHandler = async () => {
    const images = await getImages(query);
    if (images.error) {
      console.error(images.error);
      return;
    }
    setImages(images);
  };

  return (
    <div className="container mt-5">
      <input
        className="input border-2 p-1 br-2 mr-2"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for an image..."
      />
      <button
        type="submit"
        onClick={searchHandler}
        className="btn btn-primary mb-2"
      >
        Search
      </button>
      <div className="grid grid-cols-3 gap-4">
        {images.map((img) => (
          <a
            href={img.image}
            key={img.id}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={img.image}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </a>
        ))}
      </div>
    </div>
  );
};
