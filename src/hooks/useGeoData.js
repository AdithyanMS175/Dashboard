import { useEffect, useState } from "react";
import { fetchGeoData } from "../api/geoApi";

export default function useGeoData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchGeoData().then(setData);
  }, []);

  return data;
}
