"use client";
/**
 * Browser-side store used during the frontend phase (mock auth, saved list, orders).
 * The backend phase replaces these calls with server actions / API routes.
 */
import { useSyncExternalStore } from "react";
import type { Order } from "./types";

type SessionUser = { name: string; phone: string; email?: string; role: "user" | "admin" };
type State = { user: SessionUser | null; saved: string[]; orders: Order[] };

const KEY = "berim-istanbul-store-v1";
const empty: State = { user: null, saved: [], orders: [] };
let state: State = empty;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...empty, ...JSON.parse(raw) };
  } catch {}
}

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return selector(state);
    },
    () => selector(empty),
  );
}

export const store = {
  get: () => {
    load();
    return state;
  },
  login(user: SessionUser) {
    set({ user });
  },
  logout() {
    set({ user: null });
  },
  updateProfile(patch: Partial<SessionUser>) {
    if (state.user) set({ user: { ...state.user, ...patch } });
  },
  toggleSaved(id: string) {
    set({ saved: state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id] });
  },
  addOrder(o: Order) {
    set({ orders: [o, ...state.orders] });
  },
  updateOrder(code: string, patch: Partial<Order>) {
    set({ orders: state.orders.map((o) => (o.code === code ? { ...o, ...patch } : o)) });
  },
};
