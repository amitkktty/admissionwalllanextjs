'use client'

import useAppStore from "@/Store/useAppStore";
import { useEffect } from "react";

const FetchApiCallClientSide = () => {
    const {topColleges,fetchTopColleges } = useAppStore();


    useEffect(()=>{
      if (topColleges.length === 0) {
        fetchTopColleges();
      }
    },[]);
}

export default FetchApiCallClientSide