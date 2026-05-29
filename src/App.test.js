import { render, screen } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import App from './App';

test('renders the brand in the navigation', async () => {
  render(
    <HashRouter>
      <App />
    </HashRouter>
  );
  // Nav brand renders the profile's first name.
  expect(await screen.findByText(/Kaushik/i)).toBeInTheDocument();
});
