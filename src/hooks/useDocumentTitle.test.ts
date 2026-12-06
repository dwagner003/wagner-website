import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useDocumentTitle } from './useDocumentTitle';

describe('useDocumentTitle', () => {
  beforeEach(() => {
    document.title = 'Default Title';
  });

  it('sets the document title while mounted', () => {
    renderHook(() => useDocumentTitle('Page Title'));
    expect(document.title).toBe('Page Title');
  });

  it('restores the previous title on unmount', () => {
    const { unmount } = renderHook(() => useDocumentTitle('Page Title'));
    unmount();
    expect(document.title).toBe('Default Title');
  });

  it('updates when the title changes', () => {
    const { rerender } = renderHook(({ title }) => useDocumentTitle(title), {
      initialProps: { title: 'First' },
    });
    rerender({ title: 'Second' });
    expect(document.title).toBe('Second');
  });
});
