import { createContext, useContext } from "react";

export const CardContext = createContext(false);

export function useCardContext(componentName: string): void {
  const isWithinCard = useContext(CardContext);

  if (!isWithinCard) {
    throw new Error(`Card.${componentName} must be a child of <Card>`);
  }
}
