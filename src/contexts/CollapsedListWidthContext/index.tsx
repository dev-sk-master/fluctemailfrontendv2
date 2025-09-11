import { createContext, useContext, useState } from 'react';

import type {
  CollapsedListWidthContextProviderProps,
  CollapsedListWidthContextType,
} from './types';

const CollapsedListWidthContext = createContext<CollapsedListWidthContextType>({
  collapsedListWidth: 0,
  setCollapsedListWidth: () => {},
});

export const useCollapsedListWidthContext = () => {
  return useContext(CollapsedListWidthContext);
};

export const CollapsedListWidthContextProvider = ({
  children,
}: CollapsedListWidthContextProviderProps) => {
  const [collapsedListWidth, setCollapsedListWidth] = useState<number>(320);
  return (
    <CollapsedListWidthContext.Provider
      value={{ collapsedListWidth, setCollapsedListWidth }}
    >
      {children}
    </CollapsedListWidthContext.Provider>
  );
};
