import React from 'react';
import { getDynamicNavAndSearch, getSiteSettingsData } from '@/lib/cms-data';
import { NavbarClient } from './navbar-client';

export async function Navbar() {
  const [settings, { navMenus, searchIndex }] = await Promise.all([
    getSiteSettingsData(),
    getDynamicNavAndSearch(),
  ]);

  return (
    <NavbarClient
      companyName={settings.companyName}
      tagline={settings.tagline}
      logoUrl={settings.logoUrl}
      email={settings.email}
      phone={settings.phone}
      navMenus={navMenus}
      searchIndex={searchIndex}
    />
  );
}
