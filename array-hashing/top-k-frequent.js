const topKFrequent = (nums, k) => {
  const frequencyMap = new Map();

  // Count the frequency of each number in the array
  for (const num of nums) {
    frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
  }

  // Convert the frequency map to an array of [num, frequency] pairs
  const frequencyArray = Array.from(frequencyMap.entries());

  // Sort the array based on frequency in descending order
  frequencyArray.sort((a, b) => b[1] - a[1]);

  // Extract the top k frequent elements
  const result = [];
  for (let i = 0; i < k; i++) {
    result.push(frequencyArray[i][0]);
  }

  return result;
};
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1], 1)); 