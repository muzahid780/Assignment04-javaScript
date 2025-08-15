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

//console.log(onlyCharacter("Cy   bar- At  tac k "));
