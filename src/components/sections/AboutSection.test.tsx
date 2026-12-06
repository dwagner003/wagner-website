import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutSection } from './AboutSection';
import { aboutBio } from '../../data/content';

const mockUseIntersectionObserver = vi.fn();
vi.mock('../../hooks/useIntersectionObserver', () => ({
  useIntersectionObserver: () => mockUseIntersectionObserver(),
}));

describe('AboutSection', () => {
  beforeEach(() => {
    mockUseIntersectionObserver.mockReturnValue({ ref: { current: null }, isVisible: true });
  });

  it('should render the section heading', () => {
    render(<AboutSection />);
    expect(screen.getByText('about_me')).toBeInTheDocument();
  });

  it('should render the greeting', () => {
    render(<AboutSection />);
    expect(screen.getByText("Hey, I'm Devin.")).toBeInTheDocument();
  });

  it('should render every bio paragraph', () => {
    render(<AboutSection />);
    for (const paragraph of aboutBio.paragraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
    expect(screen.getByText(/Senior Software Engineer at AbsenceSoft/)).toBeInTheDocument();
  });

  it('should render the profile photo with alt text', () => {
    render(<AboutSection />);
    const photo = screen.getByRole('img', { name: aboutBio.photo.alt });
    expect(photo).toHaveAttribute('src', '/assets/ProfilePic.jpg');
  });

  it('should render the terminal command', () => {
    render(<AboutSection />);
    expect(screen.getByText('cat about.md')).toBeInTheDocument();
  });

  it('should have the about section id', () => {
    const { container } = render(<AboutSection />);
    expect(container.querySelector('#about')).toBeInTheDocument();
  });

  it('should show the card when visible', () => {
    const { container } = render(<AboutSection />);
    expect(container.querySelector('.opacity-100')).toBeInTheDocument();
  });

  it('should hide the card until it scrolls into view', () => {
    mockUseIntersectionObserver.mockReturnValue({ ref: { current: null }, isVisible: false });
    const { container } = render(<AboutSection />);
    expect(container.querySelector('.opacity-0')).toBeInTheDocument();
    expect(container.querySelector('.opacity-100')).not.toBeInTheDocument();
  });
});
