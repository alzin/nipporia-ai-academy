import React from 'react';
import { Link } from '@mui/material';

const URL_REGEX = /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/g;

const BARE_DOMAIN_TLDS = new Set(['com', 'net', 'org', 'jp', 'io', 'dev', 'app', 'ai', 'co', 'info', 'me', 'so', 'tv']);
const URL_TEST = new RegExp(URL_REGEX.source);

const looksLikeLink = (part: string): boolean => {
  if (!URL_TEST.test(part) || !part.includes('.') || part.includes('@')) return false;
  if (/^(https?:\/\/|www\.)/i.test(part)) return true;
  const host = part.split('/')[0];
  const tld = host.split('.').pop()?.toLowerCase() || '';
  return BARE_DOMAIN_TLDS.has(tld);
};

const normalizeUrl = (url: string): string => {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  if (url.startsWith('www.')) {
    return `https://${url}`;
  }
  if (url.includes('.') && !url.includes('@')) {
    return `https://${url}`;
  }
  return url;
};

export const linkifyText = (text: string): React.ReactNode[] => {
  if (!text) return [text];

  const parts = text.split(URL_REGEX);
  
  return parts.map((part, index) => {
    if (looksLikeLink(part)) {
      const normalizedUrl = normalizeUrl(part);
      return (
        <Link
          key={index}
          href={normalizedUrl}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            color: 'primary.main',
            textDecoration: 'underline',
            wordBreak: 'break-all',
            '&:hover': {
              textDecoration: 'none',
            },
          }}
        >
          {part}
        </Link>
      );
    }
    return part;
  });
};

export const LinkifiedText: React.FC<{ children: string }> = ({ children }) => {
  const linkedContent = linkifyText(children);
  
  return (
    <>
      {linkedContent}
    </>
  );
};