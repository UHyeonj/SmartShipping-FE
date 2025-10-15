import { atom } from 'jotai';

export const scheduleDateAtom = atom<{
  startDate: Date | null;
  endDate: Date | null;
}>({
  startDate: new Date(),
  endDate: new Date(),
});

export const schedulePortAtom = atom<string>('');

export const scheduleDetailAtom = atom<string>('');

export const scheduleBerthAtom = atom<string>('');
