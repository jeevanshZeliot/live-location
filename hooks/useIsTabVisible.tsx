"use client";

import { useCallback, useEffect, useState } from "react";

function useIsTabVisible() {
  const [isVisible, setIsVisible] = useState(true); // default safe

  const handleVisibility = useCallback(() => {
    setIsVisible(!document.hidden);
  }, []);

  useEffect(() => {
    // run only on client
    setIsVisible(!document.hidden);

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [handleVisibility]);

  return isVisible;
}

export default useIsTabVisible;
