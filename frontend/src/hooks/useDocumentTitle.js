import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Wanderly` : 'Wanderly — Discover the World. Create Memories.';
  }, [title]);
}
