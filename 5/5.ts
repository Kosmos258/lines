type RemoveExclamationMarksFn = (text: string) => string;

const RemoveExclamationMarks: RemoveExclamationMarksFn = (text) =>
  text.replace(/!/g, "");