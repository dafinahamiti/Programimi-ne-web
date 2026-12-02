function mbetja(buxheti, kosto, transporti) {
  return buxheti - kosto - transporti;
}
const button = document.getElementById("calculate");
button.addEventListener("click", function () {
  const result = document.getElementById("result");
  const message = document.getElementById("message");
  // Pastrojmë rezultatin e vjetër para kontrollit të hyrjeve të reja.
  result.textContent = "";
  message.textContent = "";

  const buxhetiText = document.getElementById("buxheti").value.trim();
  const kostoText = document.getElementById("kosto").value.trim();
  const transportiText = document.getElementById("transporti").value.trim();
  if (buxhetiText === "" || kostoText  === "" || transportiText === "") {
    message.textContent = "Plotëso të gjitha fushat.";
    return;
  }
  const buxheti = Number(buxhetiText);
  const kosto = Number(kostoText);
  const transporti = Number(transportiText);
  if (
    !Number.isInteger(buxheti) ||
    buxheti < 0 ||
    buxheti > 10000 ||
    !Number.isInteger(kosto) ||
    kosto  < 0 ||
    kosto  > 10000 ||!Number.isInteger(transporti) ||
    transporti < 0 ||
    transporti > 5000 
  ) {
    message.textContent = "Përdor numra të plotë brenda kufijve të shënuar.";
    return;
  }
  const rezultati = mbetja(buxheti, kosto, transporti);
  let statusi;
  if (rezultati > 0) {
    statusi = "Mbeten para.";
  } else if (rezultati === 0) {
    statusi = "Buxheti u përdor saktë.";
  } else {
    statusi = "Buxheti u tejkalua.";
  }
  result.textContent = rezultati.toFixed(2) + " €\n" + statusi;
});
