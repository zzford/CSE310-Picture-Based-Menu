import { useEffect, useState } from "react";
import { fetchMenu } from "../api";
import type { MenuItem } from "../../../shared/types";

export function useMenu() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    fetchMenu()
      .then((items) => {
        if (isActive) setMenu(items);
      })
      .catch((cause: unknown) => {
        if (isActive) {
          setError(cause instanceof Error ? cause.message : "Could not load the menu.");
        }
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  return { menu, error, isLoading };
}
