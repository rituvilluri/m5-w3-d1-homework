import { render, screen } from '@testing-library/react';
import App from './App';

test('renders facebook login button', () => {
  render(<App />);
  const buttonElement = screen.getByRole('button', {
    name: /continue with facebook/i,
  });
  expect(buttonElement).toBeInTheDocument();
});
