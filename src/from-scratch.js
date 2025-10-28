// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, i) => {
    console.log(`Value: ${value}, index: ${i}.`)
  })
};

const makePeopleHappy = (arr) => {
  arr.forEach(happy => happy.isHappy = true)
};

const getEvenNumbers = (arr) => {
  return arr
    .filter(even => even % 2 === 0)
};

const doubleEveryNumber = (arr) => {
  return arr
    .map(num => num * 2)
};

const convertToBooleans = (arr) => {
  return arr
    .map(value => Boolean(value))
};

// Create your own Higher Order Functions:
const myForEach = (arr, callBck) => {
  for (let i = 0; i < arr.length; i++) {
    console.log(callBck(arr[i]))
  }
}

const myMap = (array, transform) => {
  const newArray = []
  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    newArray.push(transform(value))
  }
  return newArray
}

const myFilter = (arr, test) => {
  const newArr = []
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) {
      newArr.push(arr[i])
    } else {
      continue
    }
  }
  return newArr
};

const myFind = (arr, test) => {
  for (let i = 0; i < arr.length; i++) {
    if (test(arr[i])) {
      return arr[i]
    } else {
      continue
    }
  }

};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
