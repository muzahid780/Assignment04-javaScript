//problem1:
function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const charge = fare * 0.2;
  const serviceCharge = 30;
  const total = fare + charge + serviceCharge;
  return total;
}

//problem2:
function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let character = "";
  for (let char of str) {
    if (char !== " ") {
      character += char;
    }
  }
  return character.toUpperCase();
}

//problem3:
function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const result1 = player1.foul + player1.cardY + player1.cardR;
  const result2 = player2.foul + player2.cardY + player2.cardR;

  if (result1 < result2) {
    return player1.name;
  } else if (result2 < result1) {
    return player2.name;
  } else {
    return "Tie";
  }
}

//problem4:
function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

//problem5:
function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  let r = 0;
  let p = 0;
  let f = 0;

  for (let mark of marks) {
    r += mark;
    if (mark >= 40) {
      p++;
    } else {
      f++;
    }
  }

  let totalResult;
  if (marks.length === 0) {
    totalResult = 0;
  } else {
    totalResult = Math.round(r / marks.length);
  }

  return {
    finalScore: totalResult,
    pass: p,
    fail: f,
  };
}
