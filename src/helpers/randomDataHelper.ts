export function getRandomNumber(min = 1000, max = 10000): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
