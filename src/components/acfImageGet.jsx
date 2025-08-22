import { useEffect, useState } from "react";

const ACFImage = ({ id, className, alt }) => {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`https://sky47.com.pk/admin/wp-json/wp/v2/media/${id}`, {
      headers: {
        'Accept': 'application/json',
        'Origin': window.location.origin
      },
      credentials: 'omit'
    })
      .then(res => res.json())
      .then(data => setUrl(data.source_url))
      .catch(err => console.error("Fetch error:", err));
  }, [id]);

  if (!url) return "";
  return <img src={url} alt={alt} className={className} />;
};

export default ACFImage;