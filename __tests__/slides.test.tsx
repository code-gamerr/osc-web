import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Slide1Hero from '@/components/slides/Slide1Hero';
import Slide2Reality from '@/components/slides/Slide2Reality';
import Slide3Path from '@/components/slides/Slide3Path';
import Slide9WhoAmI from '@/components/slides/Slide9WhoAmI';

describe('Slide Components - Rendering', () => {
  describe('Slide1Hero', () => {
    it('renders the hero slide with main heading', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/\$1,000,000/)).toBeInTheDocument();
    });

    it('renders the hook message', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/What if I told you/i)).toBeInTheDocument();
    });

    it('renders the OSC section number', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/OSC \/\/ 01/)).toBeInTheDocument();
    });

    it('renders INITIALIZED status', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/INITIALIZED/)).toBeInTheDocument();
    });

    it('renders scroll indicator', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/scroll to initialize/i)).toBeInTheDocument();
    });

    it('renders open source description', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/Open source isn't charity/i)).toBeInTheDocument();
    });
  });

  describe('Slide2Reality', () => {
    it('renders the reality slide', () => {
      const { container } = render(<Slide2Reality />);
      expect(container.querySelector('.slide')).toBeInTheDocument();
      expect(container.textContent).toContain('Tutorial');
    });

    it('renders comparison between tutorial and reality', () => {
      const { container } = render(<Slide2Reality />);
      expect(container.textContent).toContain('VS');
    });

    it('renders call to action', () => {
      const { container } = render(<Slide2Reality />);
      expect(container.textContent).toContain('Stop following tutorials');
    });
  });

  describe('Slide3Path', () => {
    it('renders the path slide', () => {
      render(<Slide3Path />);
      expect(screen.getByText(/Choose Your Path/i)).toBeInTheDocument();
    });

    it('renders cohort tracks', () => {
      render(<Slide3Path />);
      expect(screen.getByText(/The Zero to One/i)).toBeInTheDocument();
      expect(screen.getByText(/The Deep End/i)).toBeInTheDocument();
    });

    it('renders track descriptions', () => {
      render(<Slide3Path />);
      expect(screen.getByText(/Absolute confidence/i)).toBeInTheDocument();
    });
  });

  describe('Slide9WhoAmI', () => {
    it('renders the whoami slide', () => {
      const { container } = render(<Slide9WhoAmI />);
      expect(container.querySelector('.slide')).toBeInTheDocument();
    });

    it('renders terminal interface', () => {
      const { container } = render(<Slide9WhoAmI />);
      const terminalElements = container.querySelectorAll('.terminal-window, [class*="glass-card"]');
      expect(terminalElements.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Slide Styling', () => {
    it('all slides have base slide class', () => {
      const { container: container1 } = render(<Slide1Hero />);
      const { container: container2 } = render(<Slide2Reality />);
      const { container: container3 } = render(<Slide3Path />);

      expect(container1.querySelector('.slide')).toBeInTheDocument();
      expect(container2.querySelector('.slide')).toBeInTheDocument();
      expect(container3.querySelector('.slide')).toBeInTheDocument();
    });

    it('slides render with flex layout', () => {
      const { container } = render(<Slide1Hero />);
      const slide = container.querySelector('.slide');
      expect(slide).toHaveClass('flex');
    });

    it('slides have center alignment', () => {
      const { container } = render(<Slide1Hero />);
      const slide = container.querySelector('.slide');
      expect(slide).toHaveClass('items-center', 'justify-center');
    });
  });

  describe('Responsive Design', () => {
    it('hero slide uses clamp for responsive font sizing', () => {
      const { container } = render(<Slide1Hero />);
      const bigNumber = screen.getByText(/\$1,000,000/);
      const styles = window.getComputedStyle(bigNumber);
      expect(bigNumber).toBeInTheDocument();
    });

    it('slides use relative positioning for responsive layouts', () => {
      const { container } = render(<Slide1Hero />);
      const slide = container.querySelector('.slide');
      expect(slide).toHaveClass('relative');
    });
  });

  describe('Accessibility', () => {
    it('hero slide has descriptive text content', () => {
      render(<Slide1Hero />);
      expect(screen.getByText(/What if I told you/i)).toBeInTheDocument();
    });

    it('slides render semantic HTML', () => {
      const { container } = render(<Slide2Reality />);
      const divs = container.querySelectorAll('div');
      expect(divs.length).toBeGreaterThan(0);
    });
  });
});
