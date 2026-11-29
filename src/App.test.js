import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the home page with the main heading and navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Zuverlässiger Partner/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /Hauptnavigation/i })).toBeInTheDocument();
});
