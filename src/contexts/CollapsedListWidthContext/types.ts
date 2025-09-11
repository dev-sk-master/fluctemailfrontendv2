export interface CollapsedListWidthContextType {
  collapsedListWidth: number;
  setCollapsedListWidth: (width: number) => void;
}

export interface CollapsedListWidthContextProviderProps {
  children: React.ReactNode;
}
