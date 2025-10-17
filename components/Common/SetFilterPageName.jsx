"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect } from "react";

const SetFilterPageName = ({ pageName = "", searchParams = {} }) => {
  const { setFilterPageName, setFilterSearchParams } = useAppStore();
  useEffect(() => {
    setFilterPageName(pageName);
    setFilterSearchParams(searchParams);
  }, [pageName, searchParams]);
  return null;
};

export default SetFilterPageName;
