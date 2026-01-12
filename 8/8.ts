type IsAllCapsFn = (text: string) => boolean;

const isAllCaps: IsAllCapsFn = (text) => text === text.toUpperCase();