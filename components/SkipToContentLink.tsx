
import React from 'react';

interface SkipToContentLinkProps {
  targetId: string;
}

const SkipToContentLink: React.FC<SkipToContentLinkProps> = ({ targetId }) => {
  return (
    <a 
      href={`#${targetId}`}
      className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden focus:left-4 focus:top-4 focus:w-auto focus:h-auto focus:p-3 focus:bg-gray-900 focus:text-white focus:rounded-md focus:z-50"
    >
      Skip to content
    </a>
  );
};

export default SkipToContentLink;
