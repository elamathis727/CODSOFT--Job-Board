import React, { createContext } from 'react';

// Context is simplified as React Query handles most state
export const JobContext = createContext(null);

export const JobProvider = ({ children }) => {
  return (
    <JobContext.Provider value={{}}>
      {children}
    </JobContext.Provider>
  );
};
