function calculateRisk() {
  let balance = parseFloat(document.getElementById("balance").value);
  let riskPercent = parseFloat(document.getElementById("risk").value);
  let entry = parseFloat(document.getElementById("entry").value);
  let stop = parseFloat(document.getElementById("stoploss").value);
  let take = parseFloat(document.getElementById("takeprofit").value);

  if (!balance || !riskPercent || !entry || !stop) {
    alert("Please fill all required fields.");
    return;
  }

  let riskAmount = balance * (riskPercent / 100);
  let stopDistance = Math.abs(entry - stop);

  if (stopDistance === 0) {
    alert("Entry and Stop Loss cannot be the same.");
    return;
  }

  let positionSize = riskAmount / stopDistance;
  let profit = take ? Math.abs(take - entry) * positionSize : 0;
  let rr = take ? (profit / riskAmount).toFixed(2) : 0;

  document.getElementById("riskAmount").innerText = "$" + riskAmount.toFixed(2);
  document.getElementById("positionSize").innerText = positionSize.toFixed(4);
  document.getElementById("profit").innerText = "$" + profit.toFixed(2);
  document.getElementById("rr").innerText = rr;
}