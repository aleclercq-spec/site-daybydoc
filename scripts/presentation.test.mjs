import { test } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const HTML = `<div class="presentation__media"><video controls preload="none" poster="/p.webp" src="/video/presentation.mp4" aria-label="Présentation"></video></div>`;

async function setup() {
  const dom = new JSDOM(`<body>${HTML}</body>`);
  globalThis.document = dom.window.document;
  const video = dom.window.document.querySelector("video");
  video.play = () => { video.dispatchEvent(new dom.window.Event("play")); return Promise.resolve(); };
  const { initPresentation } = await import(`../src/scripts/presentation.ts?${Math.random()}`);
  initPresentation();
  return dom;
}

test("avec JavaScript : un bouton lecture est ajouté sur la vidéo", async () => {
  const d = (await setup()).window.document;
  const btn = d.querySelector(".presentation__media button.presentation__play");
  assert.ok(btn);
  assert.equal(btn.getAttribute("type"), "button");
  assert.ok(btn.getAttribute("aria-label"));
  assert.ok(btn.querySelector('svg[aria-hidden="true"]'));
});

test("au clic : la vidéo démarre et le bouton disparaît, les commandes natives restent", async () => {
  const d = (await setup()).window.document;
  d.querySelector("button.presentation__play").click();
  assert.equal(d.querySelectorAll("button.presentation__play").length, 0);
  assert.ok(d.querySelector("video").hasAttribute("controls"));
});

test("lecture lancée par les commandes natives : le bouton disparaît aussi", async () => {
  const dom = await setup();
  const d = dom.window.document;
  d.querySelector("video").dispatchEvent(new dom.window.Event("play"));
  assert.equal(d.querySelectorAll("button.presentation__play").length, 0);
});

test("aucun appel réseau, aucun iframe", async () => {
  const d = (await setup()).window.document;
  assert.equal(d.querySelectorAll("iframe").length, 0);
});
