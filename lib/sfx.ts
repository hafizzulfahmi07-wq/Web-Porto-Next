"use client";

export type SfxKind = "click" | "open" | "close" | "step" | "success";

export function isSfxEnabled(): boolean {
  return false;
}

export function setSfxEnabled(_next: boolean): void {}

export function subscribeSfx(_cb: (val: boolean) => void): () => void {
  return () => {};
}

export function playSfx(_kind: SfxKind): void {}
