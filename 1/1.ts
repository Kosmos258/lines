type StringStats = {
  letters: number;
  digits: number;
  other: number;
};

function getStringStats(text: string): StringStats {
  let letters: number = 0;
  let digits: number = 0;
  let other: number = 0;

  for (const char of text) {
    if (/[a-zA-Zа-яА-Я]/.test(char)) {
      letters++;
    } else if (/[0-9]/.test(char)) {
      digits++;
    } else {
      other++;
    }
  }

  return {
    letters,
    digits,
    other,
  };
}