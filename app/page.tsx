import React from 'react';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo';
import { HomePageClient } from '@/components/HomePageClient';

export const metadata: Metadata = buildNextMetadata(
  'home',
  'sr',
  'https://amoxphotography.com'
);

const GOOGLE_PAGEMAP_THUMBNAIL = `<!--
  <PageMap>
    <DataObject type="thumbnail">
      <Attribute name="src" value="https://amoxphotography.com/images/amox-photography.jpg"/>
      <Attribute name="width" value="1200"/>
      <Attribute name="height" value="1500"/>
    </DataObject>
  </PageMap>
-->`;

export default function HomePage() {
  return (
    <>
      <div
        hidden
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: GOOGLE_PAGEMAP_THUMBNAIL }}
      />
      <HomePageClient initialLang="sr" />
    </>
  );
}
