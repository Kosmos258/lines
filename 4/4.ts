type SplitString = (text: string, delimiter: string, joinWith?: string, joinCav?: string) => string;

const splitToString: SplitString = (
  text,
  delimiter,
  joinWith = ", ",
  quote = '"'
) =>
  text
    .split(delimiter)
    .map(part => `${quote}${part}${quote}`)
    .join(joinWith);