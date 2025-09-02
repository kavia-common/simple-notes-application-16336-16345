import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header with title', () => {
  render(<App />);
  const title = screen.getByText(/Simple Notes/i);
  expect(title).toBeInTheDocument();
});
