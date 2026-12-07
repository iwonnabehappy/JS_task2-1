// 1 Вариант
function manyChecksIf() {
  let a = Math.floor(Math.random() * 20) + 1;
  console.log(`a (if...else) = ${a}`);

  let res = '';

  if (a > 10) {
    res += 'a is bigger than 10';
  } else {
    res += 'a is less than or equal to 10 ';
    if (a === 5) {
      res += 'an example of a special case';
    }
  }

  if (a === 15) {
    res += 'but a is not 15';
  }

  if (a > 5) {
    res += 'and a is greater than 5';
  } else {
    res += 'and a is less than or equal to 5 ';
  }

  if (a % 2) {
    res += ' and a is odd';
  } else {
    res += ' and a is even ';
  }

  return res;
}

console.log(manyChecksIf());

// 2 Вариант
function manyChecksSwitch() {
  let a = Math.floor(Math.random() * 20) + 1;
  console.log(`a (switch) = ${a}`);

  let res = '';

  switch (true) {
    case a > 10:
      res += 'a is bigger than 10';
      break;
    default:
      res += 'a is less than or equal to 10 ';
      switch (a) {
        case 5:
          res += 'an example of a special case';
          break;
      }
  }

  switch (a) {
    case 15:
      res += 'but a is not 15';
      break;
  }

  switch (true) {
    case a > 5:
      res += 'and a is greater than 5';
      break;
    default:
      res += 'and a is less than or equal to 5 ';
  }

  switch (a % 2) {
    case 1:
      res += ' and a is odd';
      break;
    default:
      res += ' and a is even ';
  }

  return res;
}

console.log(manyChecksSwitch());
