import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the text tool on the home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Enter Text' })).toBeInTheDocument();
});
