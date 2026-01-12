type ReverseStringFn = (text: string) => string;

const reverseString: ReverseStringFn = (text) => {
  let result = "";
  for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
  }
  return result;
};