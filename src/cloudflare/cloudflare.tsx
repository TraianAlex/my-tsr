import { useState } from 'react';
import { secret } from '../env';

type SearchImage = {
  id: string;
  alt: string;
  image: string;
};

const getImages = async (query: string) => {
  const url = `${secret('REACT_APP_CLOUDFLARE_WORKERS_URL')}/images`;
  // const url = `http://localhost:8787/images`;
  const response = await fetch(url, {
    method: 'POST',
    body: JSON.stringify({ query }),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.json();
};

const healthText = (value: unknown): string =>
  typeof value === 'string' ? value : JSON.stringify(value);

const getHealth = async () => {
  const url = `${secret('REACT_APP_CLOUDFLARE_WORKERS_URL')}/health`;
  const response = await fetch(url, { method: 'GET' });
  const body = await response.text();
  if (!body) {
    return `${response.status} ${response.statusText}`;
  }
  try {
    const data = JSON.parse(body) as { ok?: unknown };
    if (data && typeof data === 'object' && 'ok' in data) {
      return healthText(data.ok);
    }
    return healthText(data);
  } catch {
    return body;
  }
};

export const CloudflareWorkers = () => {
  const [query, setQuery] = useState('guitar');
  const [images, setImages] = useState<SearchImage[]>([]);
  const [health, setHealth] = useState('');

  const searchHandler = async () => {
    const images = await getImages(query);
    if (images.error) {
      console.error(images.error);
      return;
    }
    setImages(images);
  };

  const getHealthHandler = async () => {
    try {
      setHealth(await getHealth());
    } catch (error) {
      setHealth(
        error instanceof Error ? error.message : 'Health request failed',
      );
    }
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
      <button
        type="submit"
        onClick={getHealthHandler}
        className="btn btn-primary mb-2"
      >
        Health
      </button>
      <div className="text-center text-2xl mb-4">{health}</div>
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
