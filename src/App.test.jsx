import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('picks a compatible main course and side when asked', async () => {
  const random = vi.spyOn(Math, 'random').mockReturnValue(0);
  try {
    render(<App />);
    expect(screen.getByText('Main Course: Pongal')).toBeInTheDocument();
    expect(screen.getByText('Side: No sides')).toBeInTheDocument();
    random.mockReturnValue(0.06);
    await userEvent.click(screen.getByRole('button', { name: 'Pick-A-Dinner' }));
    expect(screen.getByText('Main Course: Idly')).toBeInTheDocument();
    expect(screen.getByText('Side: Coconut Chutney')).toBeInTheDocument();
  } finally {
    random.mockRestore();
  }
});
