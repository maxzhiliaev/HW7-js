const arr = [10, 20, 30]
arr[1] = 10
console.log(arr)

const string = ['Slayer', 'Antrax', 'Metallica']
string[3] = 'Megadeth'
console.log(string)

const numbers = [1, 2, 3]
let sum = 0
for (const number of numbers){
      sum += number
}
console.log(sum)



const array = [100, 300, 500, 1200, 2000]
for (let i = 0; i < array.length; i++) {
}
console.log(array)

const row = ['One', 'Come together', 'Cowboys from hell', 'BYOB', 'creep']
for (let i = 0; i < row.length; i++) {
    if (row[i].length > 5) {
         console.log(row[i])
    }  
}

const maxNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let max = maxNumber[0] 
for (let i = 1; i < maxNumber.length; i++) {
    if (maxNumber[i] > max) {
        max = maxNumber[i]
    }
}
console.log('Max Number:', max)

const pair = [3, 2, 4, 9, 6, 8, 11]
for (let i = 0; i < pair.length; i++) {
    if(pair[i] % 2 === 0)
        console.log(pair[i])
}