export const pickClass = async (filePath, className) => {
  if (!filePath || !className) {
    console.error(
      "Usage: node test.js <number of rounds> <file path> <class name>"
    );
    process.exit(1);
  }
  const module = await import(`./${filePath}`);
  if (!(className in module)) {
    console.error(`Class ${className} not found ${filePath}`);
    process.exit(1);
  }
  return module[className];
};
