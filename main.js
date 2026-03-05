const input = document.getElementById("input");
const firstCurrency = document.getElementById("firstCurrency");
const secondCurrency = document.getElementById("secondCurrency");
const convertBtn = document.querySelector("button");
const convertIcon = document.querySelector("i");

const currencies = Object.keys(COUNTRY_NAMES);
// console.log(COUNTRY_NAMES);
currencies.forEach((currency) => {
  let option1 = document.createElement("option");
  option1.value = currency;
  option1.innerText = currency + "||" + COUNTRY_NAMES[currency];
  let option2 = document.createElement("option");
  option2.value = currency;
  option2.innerText = currency + "||" + COUNTRY_NAMES[currency];
  firstCurrency.append(option1);
  secondCurrency.append(option2);
});
let convert = () => {
  let amount = input.value;

  fetch("https://v6.exchangerate-api.com/v6/dcb95c6481d32319f90d27ca/latest/")
    .then((res) => res.json())
    .then((data) => {});
};

convertBtn.addEventListener("click", convert);
convertIcon.addEventListener("click", () => {
  const exchange = firstCurrency.value;
  firstCurrency.value = secondCurrency.value;
  secondCurrency.value = exchange;
});
