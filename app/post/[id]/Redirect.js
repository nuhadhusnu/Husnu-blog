'use client';
import { useEffect } from 'react';

// People are sent to the full blog (likes, comments, sharing). Link previews read this page as it is.
export default function Redirect({ id }) {
  useEffect(() => {
    window.location.replace('/#post-' + id);
  }, [id]);
  return null;
}
