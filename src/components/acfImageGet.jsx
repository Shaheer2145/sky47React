//use client;
import { useEffect, useState } from "react";
import useSWR from "swr";
import { secureFetcher, SECURITY_CONFIG } from "../config/security";

const ACFImage = ({ id, className, alt }) => {
  const [url, setUrl] = useState(null);
  const { data: data, error, isLoading } = useSWR(
        `${SECURITY_CONFIG.API_BASE_URL}/wp/v2/media/${id}`,
        secureFetcher
    );

  useEffect(() => {
    if (!id) return;
   setUrl(data?.source_url)
  }, [id]);

  if (!url) return "";
  return <img src={url} alt={alt} className={className} />;
};

export default ACFImage;