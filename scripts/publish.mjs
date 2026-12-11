#!/usr/bin/env node
/* ------------------------------------------------------------
   publish.mjs — يرفع بيانات المتجر على GitHub بدون git

   بياخد GITHUB_TOKEN من البيئة، ويقارن data/products.json
   و data/products.embed.js باللي على الريبو، وبيعمل كوميت واحد
   لو فيه فرق. لو مفيش فرق، ما بيعملش حاجة.

   الاستخدام:
     GITHUB_TOKEN=... node scripts/publish.mjs
   ------------------------------------------------------------ */
import { readFile } from "node:fs/promises";

const OWNER = "KmsStore";
const REPO = "km-store";
const BRANCH = "main";
const TOKEN = process.env.GITHUB_TOKEN || "";
const FILES = ["data/products.json", "data/products.embed.js"];
const MESSAGE = process.env.COMMIT_MESSAGE || "Sync products from Safka";

const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

async function gh(path, method = "GET", body) {
  const res = await fetch(API + path, {
    method,
    headers: {
      Authorization: `token ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "km-store-sync",
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000),
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* ignore */ }
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text.slice(0, 200)}`);
  return json;
}

async function remoteContent(path) {
  const res = await fetch(`${API}/contents/${path}?ref=${BRANCH}`, {
    headers: { Authorization: `token ${TOKEN}`, Accept: "application/vnd.github+json", "User-Agent": "km-store-sync" },
    signal: AbortSignal.timeout(30000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`read ${path} -> ${res.status}`);
  const json = await res.json();
  return Buffer.from(json.content || "", "base64").toString("utf8");
}

async function main() {
  if (!TOKEN) throw new Error("GITHUB_TOKEN مش موجود في البيئة");

  const changed = [];
  for (const path of FILES) {
    const local = await readFile(new URL("../" + path, import.meta.url), "utf8");
    const remote = await remoteContent(path);
    if (local !== remote) changed.push({ path, content: local });
  }
  if (!changed.length) {
    console.log("مفيش أي فرق عن الريبو — مفيش كوميت.");
    return 0;
  }

  const head = (await gh(`/git/ref/heads/${BRANCH}`)).object.sha;
  const baseTree = (await gh(`/git/commits/${head}`)).tree.sha;
  const tree = [];
  for (const f of changed) {
    const blob = await gh("/git/blobs", "POST", { content: f.content, encoding: "utf-8" });
    tree.push({ path: f.path, mode: "100644", type: "blob", sha: blob.sha });
  }
  const newTree = await gh("/git/trees", "POST", { base_tree: baseTree, tree });
  const commit = await gh("/git/commits", "POST", { message: MESSAGE, tree: newTree.sha, parents: [head] });
  await gh(`/git/refs/heads/${BRANCH}`, "PATCH", { sha: commit.sha, force: false });
  console.log(`اتعمل كوميت: https://github.com/${OWNER}/${REPO}/commit/${commit.sha}`);
  console.log(`الملفات: ${changed.map((c) => c.path).join(", ")}`);
  return 0;
}

main().then((c) => { process.exitCode = c || 0; }).catch((e) => { console.error("فشل: " + e.message); process.exitCode = 1; });
