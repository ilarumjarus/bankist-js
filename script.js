'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

function displayMovements(movements, sort) {
  console.log(sort);

  containerMovements.innerHTML = ''; // clearing the default html tags

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;
  console.log(movs);

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = ` <div class="movements__row">
          <div class="movements__type movements__type--${type}">${i} ${type}</div>
          <div class="movements__date">3 days ago</div>
          <div class="movements__value"> ${mov}£</div>
        </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html); // adding new elemnts in html
  });
}

function displayBalance(acc) {
  acc.balance = acc.movements.reduce((acc, cur) => acc + cur, 0);
  labelBalance.textContent = `${acc.balance} £`;
}

const createUserNames = accs => {
  accs.forEach(function (acc) {
    acc.userName = acc.owner
      .toLocaleLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};

createUserNames(accounts);

console.log(accounts);
const euroToUSD = 1.1;

function calcDisplaySummary(acc) {
  const income = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  // console.log(income);
  labelSumIn.textContent = `${income}£`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out)}£`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(mov => (mov * acc.interestRate) / 100)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumInterest.textContent = `${interest}£`;
}

//Implementing Login------

function updateUI(currentAccount) {
  // Display movements
  displayMovements(currentAccount.movements);

  // Display balance
  displayBalance(currentAccount);

  // Display summary
  calcDisplaySummary(currentAccount);
}

// Event Handlers
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  e.preventDefault();

  currentAccount = accounts.find(
    acc => acc.userName === inputLoginUsername.value
  );
  console.log(currentAccount);
  console.log(inputLoginPin.value);

  if (Number(inputLoginPin?.value) === currentAccount?.pin) {
    console.log('correct');

    // Display Welcome mds & UI
    labelWelcome.textContent = `Welcome Back ${
      currentAccount.owner.split(' ')[0]
    }`;

    containerApp.style.opacity = 100;

    //Clearing Input
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    updateUI(currentAccount);
  }
});

//Transferring Money;
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const reciverAcc = accounts.find(
    acc => acc.userName === inputTransferTo.value
  );

  console.log(amount, reciverAcc);
  if (
    amount > 0 &&
    reciverAcc &&
    currentAccount?.balance >= amount &&
    reciverAcc?.userName !== currentAccount.userName
  ) {
    currentAccount.movements.push(-amount);
    reciverAcc.movements.push(amount);

    updateUI(currentAccount);

    inputTransferAmount.value = inputTransferTo.value = '';
  }
});

//Request Loan

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  let loanAmount = inputLoanAmount.value;
  console.log(loanAmount);

  if (
    loanAmount > 0 &&
    currentAccount.movements.some(mov => mov >= loanAmount * 0.1)
  ) {
    // Add Amount
    currentAccount.movements.push(loanAmount);
    // updateUI
    updateUI(currentAccount);
    inputLoanAmount.value = '';
  }
});

// Delete Account
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  console.log('coming');
  console.log(currentAccount);
  if (
    currentAccount.userName === inputCloseUsername.value &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const closeUserIndex = accounts.findIndex(
      acc => acc.userName === currentAccount.userName
    );
    console.log(closeUserIndex);

    // Remove Account
    accounts.splice(closeUserIndex, 1);
    console.log(accounts);

    // Hide UI
    containerApp.style.opacity = 0;

    //CLearig Inputs
    inputCloseUsername = inputClosePin = '';
  }
});

let sorting = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorting);
  sorting = !sorting;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

// SIMPLE ARRAY METHODS
// SLICE -> TO EXTRACT ELEMENTS
// not mutate original
const arr = ['a', 'b', 'c', 'd', 'e'];
const slicedarr = arr.slice(1, -1);
console.log(slicedarr);
console.log(arr);

// SPLICE -> TO Delete elemnts of array
// console.log(arr.splice(1, 3));
// console.log(arr); Mutate orginal array

// REVERESE -> to REVERESE THE ARRAY ELEMETS
// console.log(arr.reverse()); //Mutate original array
console.log(arr);

// Concat -> TO add new array
const arr2 = ['f', 'g', 'h', 'i', 'j'];
const newArr = arr.concat(arr2); // not mutate
console.log(newArr);
console.log(arr, arr2);

// Join -> TO joina array into string with seprator
console.log(newArr.join('-'));

console.log(newArr);

// ----------AT Method-----------
const arrNums = [27, 89, 53];

console.log(arrNums[arrNums.length - 1]);
console.log(arrNums.slice(-1)); // return new array;
console.log(arrNums.at(-1));

// AT method in String
console.log('SUraj'.at(0));
console.log('SUraj'.at(-1));

// -------------------For EAch-Loop------------------
// movements: [200, 450, -400, 3000, -650, -130, 70, 1300];

let widthDrew = [];
let deposit = [];
for (const [i, movement] of movements.entries()) {
  if (movement < 0) {
    widthDrew.push(movement);
    console.log(`You WidhDraw ${i + 1}: ${Math.abs(movement)}`);
  } else {
    deposit.push(movement);
    console.log(`You Deposit ${i + 1}: ${movement}`);
  }
}

console.log(widthDrew);
console.log(deposit);

// ----------For-Each-Loop----------
console.log('_________For-Each-Loop-________');
// ForEach is higher order function
// has callback function
movements.forEach(function (mov, i, arr) {
  if (mov < 0) {
    widthDrew.push(mov);
    console.log(`You WidhDraw ${i + 1}: ${Math.abs(mov)}`);
  } else {
    deposit.push(mov);
    console.log(`You Deposit ${i + 1}: ${mov}`);
  }
});

// ---------For-Each with Maps-------------
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

// ----------------Challange-1-----------

const dogsJulias1 = [3, 5, 2, 12, 7];
const dogsKates1 = [4, 1, 15, 8, 3];

const dogsJulias2 = [9, 16, 6, 8, 3];
const dogsKates2 = [10, 5, 6, 1, 4];

function checkDogs(dogsJulia, dogsKate) {
  const copyDogsJulia = dogsJulia.slice();

  copyDogsJulia.splice(0, 1);
  copyDogsJulia.splice(-2);
  console.log(copyDogsJulia);

  const bothDogs = copyDogsJulia.concat(dogsKate);

  bothDogs.forEach(function (dog, i) {
    const dogtype = dog >= 3 ? 'adult' : 'puppy';
    console.log(
      `Dog number ${i + 1} is an ${dogtype}, and is ${dog} years old`
    );
  });
}

checkDogs(dogsJulias2, dogsKates2);

// -----------Map-Method---------------
const movementsUSD = movements.map(mov => mov * 1.1);

console.log(movementsUSD);

const movementsArr = movements.map((mov, i, arr) => {
  return `movemnt ${i + 1} : You ${mov > 0 ? 'Deposit' : 'Withdraw'} ${mov}`;
});

console.log(movementsArr);

// ---------FIlter Method---------------
const deposits = movements.filter(function (mov) {
  return mov > 0;
});
console.log(deposits);

const depositFor = [];
for (const mov of movements) {
  if (mov > 0) {
    depositFor.push(mov);
  }
}

console.log(depositFor);

const withdraws = movements.filter(mov => mov < 0);
console.log(withdraws);

let sumMovements = 0;
movements.reduce(mov => mov + sumMovements);
console.log(sumMovements);

// ---------Reduce Method----------
const balance = movements.reduce((acc, cur) => acc + cur, 0);
console.log(balance);

let balanceFor = 100;
for (const mov of movements) {
  balanceFor += mov;
}
console.log(balanceFor);

// Getting maxximum value
const maxVal = movements.reduce(
  (acc, cur) => (cur > acc ? (acc = cur) : acc),
  movements[0]
);

console.log(maxVal);

const maxVal2 = movements.reduce((acc, cur) => {
  if (acc > cur) return acc;
  else return cur;
});

console.log(maxVal2);

// --------Challange - 2------------
function calcAverageHumanAge(ages) {
  const humanAge = ages.map((dogAge, i) => (dogAge <= 2 ? 2 : 16 + dogAge * 4));
  console.log(humanAge);

  const adultDogs = humanAge.filter(age => age >= 18);
  console.log(adultDogs);

  const averageAge = adultDogs.reduce(
    (acc, cur, i, arr) => acc + cur / arr.length,
    0
  );
  //  console.log(averageAge);
  return averageAge;
}

const calcAverageHumanAge2 = ages =>
  ages
    .map(dogAge => (dogAge <= 2 ? 2 : 16 + dogAge * 4))
    .filter(age => age >= 18)
    .reduce((acc, age, i, arr) => acc + age / arr.length, 0);

const avg11 = calcAverageHumanAge2([5, 2, 4, 1, 15, 8, 3]);
const avg22 = calcAverageHumanAge2([16, 6, 10, 5, 6, 1, 4]);

const avg1 = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
const avg2 = calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);
console.log(avg1, avg2);
console.log(avg11, avg22);

// ---------------Chaining Methods------------
// const euroToUSD = 1.1;
const totalDepositInUSD = movements
  .filter(mov => mov > 0)
  .map((mov, i, arr) => mov * euroToUSD)
  .reduce((acc, mov, i, arr) => acc + mov, 0);

console.log(totalDepositInUSD);

// --------Find-Method-----------
const firstWidthraw = movements.find(mov => mov < 0);
console.log(movements);
console.log(firstWidthraw);

console.log(accounts);

const findOwner = accounts.find(acc => acc.owner === 'Jessica Davis');
console.log(findOwner);

let findOwnerFor;
for (const account of accounts) {
  if (account.owner === 'Jessica Davis') {
    findOwnerFor = account;
  }
}
console.log(findOwnerFor);

// ---------Some Method------------
// returns true if any element pass the condition
const anyDepositss = movements.some(mov => mov > 0);
console.log(anyDepositss); // return true/false

// ----------Every-Method----------
// only true when all te elemnsts pass the condiiton
const allDeposits = account4.movements.every(mov => mov > 0);
console.log(allDeposits);

// Seprate caallBack in methods
const checkDeposit = mov => mov > 0;

console.log(movements.some(checkDeposit));
console.log(movements.every(checkDeposit));
console.log(movements.filter(checkDeposit));

// ---Flat method--------- Used in Nested Arrays
const arr1 = [1, 2, [3, 4], 5, [6, 7]];
console.log(arr1.flat());
const arrDeep = [1, 2, [3, 4, [5]], 6, 7];
console.log(arrDeep.flat(2));

// Flat Map -> combiles both map and flat methods
const overAllBalance = accounts
  .flatMap(acc => acc.movements)
  .reduce((acc, mov) => acc + mov, 0);
console.log(overAllBalance);

// -----------Sort Method-----------

console.log(movements);

// Asending Order
// const asecMovements = movements.sort((a, b) => {
//   if (a > b) {
//     return 1; // swicth
//   }
//   if (a < b) {
//     return -1; // keep same
//   }
// });

const asecMovements = movements.sort((a, b) => a - b);

console.log(asecMovements);

// Deseding Order
// const descMovements = movements.sort((a, b) => {
//   if (a > b) {
//     return -1;
//   }
//   if (a < b) {
//     return 1;
//   }
// });

const descMovements = movements.sort((a, b) => b - a);
console.log(descMovements);

// --------Ways to creating anf filling arrays Programatically
const x = new Array(7); // create empty 7 elements
console.log(x);

console.log(x.fill(8, 2, 6));

// Use Fill method in other arrays
const normalArr = [1, 2, 3, 4, 5];
normalArr.fill(28, 3);
console.log(normalArr);

// Next way of creatng array Programticaly
console.log(Array.from({ length: 7 }, () => 9));
console.log(Array.from({ length: 7 }, (_, i) => i + 1));

// Convert NodeList to Array
labelBalance.addEventListener('click', function () {
  const movementsUI = Array.from(
    document.querySelectorAll('.movements__value'),
    el => el.textContent.replace('£', '')
  );
  console.log(movementsUI);
});

// ---------Practice Array Methods----------

// 1.
const bankDepositSum = accounts
  .flatMap(cur => cur.movements)
  .filter(cur => cur > 0)
  .reduce((acc, cur) => acc + cur, 0);
console.log(bankDepositSum);

// 2;
const numDeposits1000 = accounts
  .flatMap(cur => cur.movements)
  .filter(cur => cur >= 1000).length;
console.log(numDeposits1000);

const numDeposits1000Reduce = accounts
  .flatMap(cur => cur.movements)
  .reduce((count, cur) => (cur >= 1000 ? count + 1 : count), 0);
console.log(numDeposits1000Reduce);

// 3.
const { depositss, withdrawss } = accounts
  .flatMap(cur => cur.movements)
  .reduce(
    (sums, cur) => {
      // cur > 0 ? (sums.depositss += cur) : (sums.withdrawss += cur);
      sums[cur > 0 ? 'depositss' : 'withdrawss'] += cur;
      return sums;
    },
    { depositss: 0, withdrawss: 0 }
  );
console.log(depositss, withdrawss);

// 4.)
const convertTitleCase = str => {
  const exceptions = ['and', 'is', 'a'];

  function capitalize1(str) {
    return str[0].toUpperCase() + str.slice(1);
  }
  const titleCase = str
    .toLowerCase()
    .split(' ')
    .map(cur =>
      exceptions.includes(cur) ? cur : cur[0].toUpperCase() + cur.slice(1)
    )
    .join(' ');

  return capitalize1(titleCase);
};
console.log(convertTitleCase('and this is a nice title'));

// ------Challange-4----------------

const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];

// 1.)
dogs.forEach((cur, i) => {
  cur.recommendedFood = `${Math.trunc(cur.weight ** 0.75 * 28)}`;
});

console.log(dogs);

// 2.)
const sarahDog = dogs.find(cur => cur.owners.includes('Sarah'));
console.log(sarahDog);
console.log(
  `Sarah dogs eating ${
    sarahDog.curFood > sarahDog.recommendedFood ? 'too much' : 'too less'
  }`
);

// 3.)
const ownersEatTooMuch = dogs
  .filter(dog => dog.curFood > dog.recommendedFood)
  .flatMap(dog => dog.owners);
console.log(ownersEatTooMuch);

const ownersEatTooLittle = dogs
  .filter(dog => dog.curFood < dog.recommendedFood)
  .flatMap(dog => dog.owners);
console.log(ownersEatTooLittle);

// 4.)
console.log(`${ownersEatTooMuch.join(' and ')} dogs eats too much`);
console.log(`${ownersEatTooLittle.join(' and ')} dogs eats too Little`);

// 5.)
console.log(dogs.some(dog => dog.curFood === dog.recommendedFood));

function isOkay(dog) {
  return (
    dog.curFood > dog.recommendedFood * 0.9 &&
    dog.curFood < dog.recommendedFood * 1.1
  );
}

// 6.)
console.log(dogs.some(cur => isOkay(cur)));

// 7.)
const dogsOkay = dogs.filter(cur => isOkay(cur));
console.log(dogsOkay);

// 8.)
console.log(dogs.slice().sort((a, b) => a.recommendedFood - b.recommendedFood));
