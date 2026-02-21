'use client';

import { useEffect, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';

interface BlogContentProps {
  content: string;
}

export default function BlogContent({ content }: BlogContentProps) {
  const [sanitizedContent, setSanitizedContent] = useState<string>('');

  useEffect(() => {
    // Sanitize the HTML content to prevent XSS attacks
    const cleanContent = DOMPurify.sanitize(content, {
      ALLOWED_TAGS: [
        'p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'ul', 'ol', 'li', 'blockquote', 'a', 'img', 'div', 'span', 'pre', 'code',
        'table', 'thead', 'tbody', 'tr', 'td', 'th'
      ],
      ALLOWED_ATTR: [
        'href', 'src', 'alt', 'title', 'class', 'id', 'target', 'rel',
        'width', 'height', 'style'
      ],
      ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp|data):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
    });

    setSanitizedContent(cleanContent);
  }, [content]);

  return (
    <div 
      className="blog-content prose prose-lg max-w-none
        prose-headings:text-gray-900 prose-headings:font-bold
        prose-h1:text-3xl prose-h1:mb-6 prose-h1:mt-8
        prose-h2:text-2xl prose-h2:mb-4 prose-h2:mt-6
        prose-h3:text-xl prose-h3:mb-3 prose-h3:mt-5
        prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
        prose-a:text-familyhub-orange prose-a:no-underline hover:prose-a:underline
        prose-strong:text-gray-900 prose-strong:font-semibold
        prose-ul:mb-4 prose-ol:mb-4
        prose-li:text-gray-700 prose-li:mb-1
        prose-blockquote:border-l-4 prose-blockquote:border-familyhub-orange 
        prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-600
        prose-img:rounded-lg prose-img:shadow-md prose-img:mx-auto
        prose-pre:bg-gray-100 prose-pre:p-4 prose-pre:rounded-lg
        prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded
        prose-table:w-full prose-table:border-collapse
        prose-th:border prose-th:border-gray-300 prose-th:bg-gray-50 prose-th:p-2
        prose-td:border prose-td:border-gray-300 prose-td:p-2"
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  );
}
