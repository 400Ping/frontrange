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

import {statSync} from 'node:fs';
import path from 'node:path';
import {deployment} from './site';

const root = path.resolve(__dirname, '..');
const docs = path.join(root, 'docs');
const inDocs = (target: string) => target === docs || target.startsWith(docs + path.sep);

type Node = {type: string; url?: string; children?: Node[]};

// Keep GitHub Markdown intact. Only links leaving the documentation need rewriting.
export default function repoLinks() {
  return (tree: Node, file: {path: string}) => {
    if (!file.path || !inDocs(file.path)) return;
    function visit(node: Node) {
      node.children?.forEach(visit);
      if (node.type !== 'link' && node.type !== 'definition') return;
      const url = node.url;
      if (!url || /^(?:[a-z][\w+.-]*:|[/?#])/i.test(url)) return;
      const pathname = url.split(/[?#]/, 1)[0];
      const target = path.resolve(path.dirname(file.path), decodeURIComponent(pathname));
      if (inDocs(target)) return;
      const relative = path.relative(root, target);
      if (relative.startsWith('..') || path.isAbsolute(relative)) throw Error(`Outside repository: ${url}`);
      const kind = statSync(target).isDirectory() ? 'tree' : 'blob';
      const encoded = relative.split(path.sep).map(encodeURIComponent).join('/');
      node.url = `${deployment.repository}/${kind}/main/${encoded}${url.slice(pathname.length)}`;
    }
    visit(tree);
  };
}
