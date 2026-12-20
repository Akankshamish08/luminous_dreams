import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { LuxuryLoader } from '../components/common/LuxuryLoader';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const activeCountRef = useRef(0);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('Loading collection...');

  const startLoading = useCallback((customMessage = 'Loading...') => {
    activeCountRef.current += 1;
    if (customMessage) setMessage(customMessage);
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    activeCountRef.current = Math.max(0, activeCountRef.current - 1);
    if (activeCountRef.current === 0) {
      setIsLoading(false);
    }
  }, []);

  const withLoader = useCallback(
    async (task, customMessage = 'Loading...') => {
      startLoading(customMessage);
      try {
        return typeof task === 'function' ? await task() : await task;
      } finally {
        stopLoading();
      }
    },
    [startLoading, stopLoading]
  );

  return (
    <LoadingContext.Provider
      value={{
        isLoading,
        message,
        startLoading,
        stopLoading,
        withLoader,
      }}
    >
      {children}
      {isLoading && <LuxuryLoader mode="overlay" message={message} />}
    </LoadingContext.Provider>
  );
};

export const useGlobalLoader = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useGlobalLoader must be used within a LoadingProvider');
  }
  return context;
};
