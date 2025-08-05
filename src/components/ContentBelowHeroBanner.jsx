import React, { useEffect } from 'react';

const ContentBelowHeroBanner = ({ data }) => {
    return (
        <div dangerouslySetInnerHTML={{ __html: data?.add_content }}></div>
    );
};

export default ContentBelowHeroBanner;