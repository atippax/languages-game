export function randomIndex(listItem: unknown[]) {
  const randomIndex = Math.floor(Math.random() * listItem.length);
  return randomIndex;
}
export function sortWord(word: string) {
  return word.split("").sort().join("");
}
const BASECASE = 1;
function removeStringAtIndex(word: string, index: number) {
  return word.substring(0, index) + word.substring(index + 1);
}
function isBaseCase(word: string) {
  return word.length == BASECASE;
}
export function sort(word: string): string {
  if (isBaseCase(word)) return word;
  const firstChar = pickSmallestInWord(word);
  const indexToRemove = word.indexOf(firstChar);
  const restWord = removeStringAtIndex(word, indexToRemove);
  console.log("first ", firstChar, "remove", indexToRemove, "rest", restWord);
  return firstChar + sort(restWord);
}

function pickSmallestInWord(word: string, picked?: string): string {
  if (!picked) {
    if (isBaseCase(word)) {
      return word;
    } else {
      picked = word[0];
    }
  }
  const firstChar = word[0];
  if (picked < firstChar) {
    picked = firstChar;
    const indexToRemove = word.indexOf(firstChar);
    const restWord = removeStringAtIndex(word, indexToRemove);
    return pickSmallestInWord(picked, restWord);
  }
  const indexToRemove = 0;
  const restWord = removeStringAtIndex(word, indexToRemove);
  return pickSmallestInWord(picked, restWord);
}
