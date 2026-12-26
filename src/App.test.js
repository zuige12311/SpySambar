// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SpySambar title', () => {
    render(<App />);
    const titleElement = screen.getByText(/SpySambar/i);
    expect(titleElement).toBeInTheDocument();
});
