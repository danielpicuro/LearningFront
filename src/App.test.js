import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hola mundo', () => {
  render(<App />);
  const heading = screen.getByText(/Hola Mundo/i);
  expect(heading).toBeInTheDocument();
});