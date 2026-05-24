'use client';
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function Translate({ tKey }: { tKey: string }) {
  const { t } = useLanguage();
  return <>{t(tKey)}</>;
}
