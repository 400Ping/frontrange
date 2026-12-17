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

import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {brandFor, defaultBrand, deployment, organization} from './site';
import repoLinks from './repoLinks';

const {url, baseUrl, repository} = deployment;
const brand = brandFor(defaultBrand);

export default {
  title: brand.name,
  tagline: 'Open-weight models with an accountable supply chain',
  url, baseUrl,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {format: 'detect', mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  presets: [['classic', {
    blog: false,
    docs: {
      path: '../docs',
      sidebarPath: './sidebars.ts',
      editUrl: ({docPath}) => `${repository}/edit/main/docs/${docPath}`,
      beforeDefaultRemarkPlugins: [repoLinks],
    },
    theme: {customCss: './src/css/custom.css'},
  } satisfies Options]],
  themes: [
    '@docusaurus/theme-mermaid',
    ['@easyops-cn/docusaurus-search-local', {hashed: true, docsDir: '../docs', indexBlog: false}],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    ...(organization.announcement && {announcementBar: {
      id: 'project-status', content: organization.announcement,
    }}),
    navbar: {items: [
      {to: '/docs/', label: 'Docs', position: 'left'},
      {to: '/docs/roadmap/', label: 'Roadmap', position: 'left'},
      {href: `${repository}/wiki`, label: 'Research', position: 'left'},
      {href: repository, label: 'GitHub', position: 'right'},
    ]},
    footer: {
      links: [
        {label: 'Documentation', to: '/docs/'},
        {label: 'Contributing', href: `${repository}/blob/main/CONTRIBUTING.md`},
        {label: 'Discussions', href: `${repository}/discussions`},
        {label: 'Apache-2.0 license', href: `${repository}/blob/main/LICENSE`},
        ...organization.links,
      ],
      copyright: brand.name,
    },
  } satisfies ThemeConfig,
} satisfies Config;
