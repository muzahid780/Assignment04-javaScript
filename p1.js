function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const charge = fare * 0.2;
  const serviceCharge = 30;
  const total = fare + charge + serviceCharge;
  return total;
}

//console.log(totalFine(200));
