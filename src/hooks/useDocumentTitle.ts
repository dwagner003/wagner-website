import { useEffect } from 'react';

// Sets the browser tab title while a page is mounted, then restores the previous title.
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
