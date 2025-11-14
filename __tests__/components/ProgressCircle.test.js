import React from 'react';
import { render } from '@testing-library/react-native';
import ProgressCircle from '../../components/ProgressCircle';
import { ThemeProvider } from '../../contexts/ThemeContext';

// Wrapper component for tests
const TestWrapper = ({ children }) => (
  <ThemeProvider>{children}</ThemeProvider>
);

describe('ProgressCircle Component', () => {
  it('renders correctly with progress', () => {
    const { getByText } = render(
      <TestWrapper>
        <ProgressCircle progress={75} size={100} />
      </TestWrapper>
    );
    
    expect(getByText('75%')).toBeTruthy();
  });

  it('renders 0% progress', () => {
    const { getByText } = render(
      <TestWrapper>
        <ProgressCircle progress={0} size={100} />
      </TestWrapper>
    );
    
    expect(getByText('0%')).toBeTruthy();
  });

  it('renders 100% progress', () => {
    const { getByText } = render(
      <TestWrapper>
        <ProgressCircle progress={100} size={100} />
      </TestWrapper>
    );
    
    expect(getByText('100%')).toBeTruthy();
  });

  it('handles progress over 100%', () => {
    const { getByText } = render(
      <TestWrapper>
        <ProgressCircle progress={150} size={100} />
      </TestWrapper>
    );
    
    expect(getByText('150%')).toBeTruthy();
  });
});

