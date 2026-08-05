"use client";

import { useEffect, useState } from "react";

export function useLocalStorage(
  key: string,
  initialValue: string
) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const stored = localStorage.getItem(key);

    if (stored !== null) {
      setValue(stored);
    }
  }, [key]);

  const saveValue = (newValue: string) => {
    localStorage.setItem(key, newValue);
    setValue(newValue);
  };

  return {
    value,
    saveValue,
  };
}