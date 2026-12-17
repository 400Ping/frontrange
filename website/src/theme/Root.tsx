/*
 *  Licensed to the Apache Software Foundation (ASF) under one
 *  or more contributor license agreements.  See the NOTICE file
 *  distributed with this work for additional information
 *  regarding copyright ownership.  The ASF licenses this file
 *  to you under the Apache License, Version 2.0 (the
 *  "License"); you may not use this file except in compliance
 *  with the License.  You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing,
 *  software distributed under the License is distributed on an
 *  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 *  KIND, either express or implied.  See the License for the
 *  specific language governing permissions and limitations
 *  under the License.
*/

import React, {useEffect, useState, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {BrandContext} from '../brand';
import {brandFor, brands, defaultBrand, deployment, enableBrandSwitcher, type BrandId} from '../../site';

const key = `${deployment.baseUrl}display-brand`;

export default function Root({children}: {children: ReactNode}) {
  const [id, setId] = useState<BrandId>(defaultBrand);
  // Hydrate the static default first. Storage may be blocked in private browsing.
  useEffect(() => {
    if (!enableBrandSwitcher) return;
    try {
      const saved = localStorage.getItem(key);
      if (saved && Object.hasOwn(brands, saved)) setId(saved as BrandId);
    } catch { /* keep the configured default */ }
  }, []);
  function select(next: BrandId) {
    setId(next);
    try { localStorage.setItem(key, next); } catch { /* session only */ }
  }
  const brand = brandFor(id);
  return (
    <BrandContext.Provider value={{...brand, select}}>
      <Head>
        <link rel="icon" href={brand.logo} />
      </Head>
      <style>{`:root {--brand-light:${brand.primary};--brand-dark:${brand.dark}}`}</style>
      {children}
    </BrandContext.Provider>
  );
}
