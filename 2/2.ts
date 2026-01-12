function cssToCamelCase(style: string): string {
  const parts: string[] = style.split("-");

  const result: string = parts
    .map((part: string, index: number) => {
      if (index === 0) {
        return part;
      }

      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");

  return result;
}