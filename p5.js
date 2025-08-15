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

//console.log(resultReport([87, 45, 20, 56, 39, 99]));
