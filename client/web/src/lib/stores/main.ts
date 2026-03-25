import { writable } from 'svelte/store';

export const imgUrl = writable('');
export const ocrResult = writable('');
export const result = writable({});
