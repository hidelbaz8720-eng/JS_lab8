function effectuerCalcul(a, b, operation) {
  const num1 = Number(a);
  const num2 = Number(b);


  if (isNaN(num1) || isNaN(num2)) {
    throw new Error("Veuillez entrer des nombres valides");
  }

  if (operation === "/" && num2 === 0) {
    throw new Error("Division par zéro impossible");
  }

  let resultat;

  switch (operation) {
    case "+":
      resultat = num1 + num2;
      break;
    case "-":
      resultat = num1 - num2;
      break;
    case "*":
      resultat = num1 * num2;
      break;
    case "/":
      resultat = num1 / num2;
      break;
    default:
      throw new Error("Opération invalide");
  }

  return resultat;
}

function calculer(a, b, op) {
  try {
    const resultat = effectuerCalcul(a, b, op);
    console.log(`Resultat de ${a} ${op} ${b} = ${resultat}`);
  } catch (erreur) {
    console.error("Erreur :", erreur.message);
  }
}

calculer(10, 5, "+");
calculer(10, 0, "/");
calculer("a", 5, "*");
