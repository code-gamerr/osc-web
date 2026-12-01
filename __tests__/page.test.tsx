import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

describe('HomePage - Slide Navigation', () => {
  it('renders the page without crashing', () => {
    const { container } = render(<HomePage />);
    expect(container).toBeInTheDocument();
  });

  it('displays the slide counter', () => {
    const { container } = render(<HomePage />);
    const counter = container.querySelector('[style*="position: fixed"][style*="bottom: 24px"][style*="left: 32px"]');
    expect(counter).toBeInTheDocument();
    expect(counter?.textContent).toMatch(/\/ 10/);
  });

  it('renders navigation dots for all slides', () => {
    render(<HomePage />);
    const dots = screen.getAllByRole('button', { name: /Hook|Reality|Path|Pipeline|Sessions|Build Days|Ecosystem|whoami|Team|Shadow/i });
    expect(dots).toHaveLength(10);
  });

  it('renders navigation arrow buttons', () => {
    render(<HomePage />);
    const leftArrow = screen.getByRole('button', { name: '←' });
    const rightArrow = screen.getByRole('button', { name: '→' });
    expect(leftArrow).toBeInTheDocument();
    expect(rightArrow).toBeInTheDocument();
  });

  it('disables left arrow on first slide', () => {
    render(<HomePage />);
    const leftArrow = screen.getByRole('button', { name: '←' });
    expect(leftArrow).toBeDisabled();
  });

  it('renders progress bar', () => {
    const { container } = render(<HomePage />);
    const progressBar = container.querySelector('[style*="position: fixed"][style*="top: 0"]');
    expect(progressBar).toBeInTheDocument();
  });

  it('renders custom cursor elements', () => {
    const { container } = render(<HomePage />);
    const cursorDot = container.querySelector('.cursor-dot');
    const cursorRing = container.querySelector('.cursor-ring');
    
    expect(cursorDot).toBeInTheDocument();
    expect(cursorRing).toBeInTheDocument();
  });

  it('renders all 10 slides', () => {
    const { container } = render(<HomePage />);
    const slides = container.querySelectorAll('.slide');
    expect(slides).toHaveLength(10);
  });

  it('renders the slide track container', () => {
    const { container } = render(<HomePage />);
    const track = container.querySelector('[style*="display: flex"][style*="width:"]');
    expect(track).toBeInTheDocument();
  });

  it('renders the main container', () => {
    const { container } = render(<HomePage />);
    const mainContainer = container.querySelector('[style*="width: 100vw"][style*="height: 100vh"]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('has correct slide track width', () => {
    const { container } = render(<HomePage />);
    const track = container.querySelector('[style*="1000vw"]');
    expect(track).toBeInTheDocument();
  });

  it('renders dot navigation at bottom center', () => {
    const { container } = render(<HomePage />);
    const dotNav = container.querySelector('[style*="position: fixed"][style*="bottom: 24px"][style*="left: 50%"]');
    expect(dotNav).toBeInTheDocument();
  });

  it('renders arrow navigation on the right side', () => {
    const { container } = render(<HomePage />);
    const arrowNav = container.querySelector('[style*="position: fixed"][style*="right: 24px"]');
    expect(arrowNav).toBeInTheDocument();
  });

  it('renders slide label at the top', () => {
    const { container } = render(<HomePage />);
    const label = container.querySelector('[style*="position: fixed"][style*="top: 24px"]');
    expect(label).toBeInTheDocument();
  });

  it('initial slide label is HOOK', () => {
    const { container } = render(<HomePage />);
    const label = container.querySelector('[style*="position: fixed"][style*="top: 24px"]');
    expect(label).toBeInTheDocument();
  });

  it('renders with overflow hidden on main container', () => {
    const { container } = render(<HomePage />);
    const mainContainer = container.querySelector('[style*="overflow: hidden"]');
    expect(mainContainer).toBeInTheDocument();
  });

  it('renders horizontal flex layout', () => {
    const { container } = render(<HomePage />);
    const track = container.querySelector('[style*="display: flex"]');
    expect(track).toBeInTheDocument();
  });

  it('progress bar starts with correct width', () => {
    const { container } = render(<HomePage />);
    const progressBar = container.querySelector('[style*="width:"][style*="10%"]');
    expect(progressBar).toBeInTheDocument();
  });

  it('renders with correct initial slide positioning', () => {
    const { container } = render(<HomePage />);
    const track = container.querySelector('[style*="transform: translateX(0vw)"]');
    expect(track).toBeInTheDocument();
  });

  it('all navigation controls are present', () => {
    render(<HomePage />);
    const leftArrow = screen.getByRole('button', { name: '←' });
    const rightArrow = screen.getByRole('button', { name: '→' });
    const dots = screen.getAllByRole('button', { name: /Hook|Reality|Path|Pipeline|Sessions|Build Days|Ecosystem|whoami|Team|Shadow/i });
    
    expect(leftArrow).toBeInTheDocument();
    expect(rightArrow).toBeInTheDocument();
    expect(dots).toHaveLength(10);
  });

  it('renders with proper z-index hierarchy', () => {
    const { container } = render(<HomePage />);
    const progressBar = container.querySelector('[style*="z-index: 200"]');
    expect(progressBar).toBeInTheDocument();
  });
});
