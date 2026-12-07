let a = Math.floor(Math.random() * 100);
console.log(`a = ${a}`);

// 1 Вариант
let firstCheck;
if (a > 10) {
  firstCheck = a;
} else {
  firstCheck = a * 2;
}

let resultIf;
if (firstCheck > 5) {
  resultIf = (2 * a) + 1;
} else {
  let secondCheck;
  if (a < 3) {
    secondCheck = 1;
  } else {
    secondCheck = 2 * (a - 2);
  }

  if (secondCheck > 4) {
    resultIf = 5;
  } else {
    if (a % 2 == 0) {
      resultIf = 6;
    } else {
      resultIf = 7;
    }
  }
}

console.log('Результат (if...else):', resultIf);

// 2 Вариант
let firstCheckSwitch;
switch (true) {
  case a > 10:
    firstCheckSwitch = a;
    break;
  default:
    firstCheckSwitch = a * 2;
}

let resultSwitch;
switch (true) {
  case firstCheckSwitch > 5:
    resultSwitch = (2 * a) + 1;
    break;
  default:
    let secondCheckSwitch;
    switch (true) {
      case a < 3:
        secondCheckSwitch = 1;
        break;
      default:
        secondCheckSwitch = 2 * (a - 2);
    }

    switch (true) {
      case secondCheckSwitch > 4:
        resultSwitch = 5;
        break;
      default:
        switch (a % 2) {
          case 0:
            resultSwitch = 6;
            break;
          default:
            resultSwitch = 7;
        }
    }
}

console.log('Результат (switch):', resultSwitch);
