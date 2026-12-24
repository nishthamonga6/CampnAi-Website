'use client';

import { useEffect } from 'react';
import { initSite } from '../lib/site';

export default function SiteScript() {
  useEffect(() => {
    initSite();
  }, []);
  return null;
}
