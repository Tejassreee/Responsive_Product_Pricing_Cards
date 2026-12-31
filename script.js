const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingDetails = document.querySelectorAll(".billing-detail");

function setBillingPeriod(period) {
  prices.forEach((price) => {
    price.textContent = price.dataset[period];
  });

  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  billingDetails.forEach((detail) => {
    detail.textContent = period === "monthly" ? "Billed monthly" : "Billed annually";
  });

  monthlyButton.setAttribute("aria-pressed", String(period === "monthly"));
  yearlyButton.setAttribute("aria-pressed", String(period === "yearly"));
  monthlyButton.classList.toggle("active", period === "monthly");
  yearlyButton.classList.toggle("active", period === "yearly");
}

monthlyButton.addEventListener("click", () => setBillingPeriod("monthly"));
yearlyButton.addEventListener("click", () => setBillingPeriod("yearly"));

setBillingPeriod("monthly");
