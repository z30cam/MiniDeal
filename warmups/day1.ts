function sum(nums: number[]): number {
    let total = 0;
    nums.forEach((n) => {
        total += n;
    });
    return total
}

console.log(sum([1, 2, 3]));

function average(nums: number[]): number {
  if (nums.length === 0) {
    return 0;
  }
  return sum(nums) / nums.length
}

console.log(average([2,4]));
console.log(average([]))

function isEven(n: number): boolean {
  return n % 2 === 0;
}

console.log(isEven(4))
console.log(isEven(7))

function capitalise(word: string): string {
    if (word.length === 0 ) {
        return ""
    }
    const first = word[0].toUpperCase()
    const rest = word.slice(1)
    return first + rest 
}

console.log(capitalise("mould"))
console.log(capitalise(""))

function largest(nums: number[]): number {
    if (nums.length === 0) {
        return 0
    }
    let biggest = nums[0]
    nums.forEach((n) => {
        if (n > biggest) {
            biggest = n 
        }
    })
    return biggest
}

console.log(largest([3, 9, 2]))
console.log(largest([-5, -2]))