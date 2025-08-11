import React from 'react';
import DOMPurify from 'dompurify';

const ContentBelowHeroBanner = ({ data }) => {
    return (
        <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data?.add_content || "") }}></div>
    );
};

export default ContentBelowHeroBanner;