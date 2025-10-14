import { atom } from 'jotai';

export const scheduleDateAtom = atom<{
  startDate: Date | null;
  endDate: Date | null;
}>({
  startDate: null,
  endDate: null,
});

export const schedulePortAtom = atom<string>('여수항');

export const scheduleDetailAtom = atom<string>('');

export const scheduleBerthAtom = atom<string>('');
