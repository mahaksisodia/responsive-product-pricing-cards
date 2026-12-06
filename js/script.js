// Monthly / yearly pricing switch.
"use strict";

const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".price-unit");
const billingDetails = document.querySelectorAll(".billing-detail");
const billingNote = document.getElementById("billing-note");

function setPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  billingDetails.forEach((detail) => {
    detail.textContent = period === "monthly" ? "Billed monthly" : "Billed yearly · Save 20%";
  });

  const isMonthly = period === "monthly";
  monthlyButton.classList.toggle("active", isMonthly);
  yearlyButton.classList.toggle("active", !isMonthly);
  monthlyButton.setAttribute("aria-pressed", String(isMonthly));
  yearlyButton.setAttribute("aria-pressed", String(!isMonthly));

  billingNote.textContent = isMonthly
    ? "Billed monthly. Switch to yearly and save 20%."
    : "Yearly billing selected — save 20% compared with monthly billing.";
}

monthlyButton.addEventListener("click", () => setPeriod("monthly"));
yearlyButton.addEventListener("click", () => setPeriod("yearly"));

document.getElementById("year").textContent = String(new Date().getFullYear());
setPeriod("monthly");
