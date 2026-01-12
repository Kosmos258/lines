type MakeAbbreviation = (phrase: string) => string;

const makeAbbreviation: MakeAbbreviation = (phrase) =>
  phrase
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase())
    .join("");