const BASE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies';
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
// to see the country list 
// for (code in countryList){
//     console.log(code, countryList[code]); // currency_Code, country_Code
// }
for (let select of dropdowns){
    for (currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from"&&currCode === "USD"){
            newOption.selected = "selected";
        }else if (select.name === "to"&&currCode === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt) => {
        updateFlag(evt.target); // the changed element is passed by target
    });
}
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    // console.log(amtVal);
    if (amtVal === " " || amtVal < 1){
        amtVal = 1;
        amount.value = 1;
    }
    // console.log(fromCurr.value.toLowerCase(), toCurr.value.toLowerCase());
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data  = await response.json();
    fromCurrLowerCase = fromCurr.value.toLowerCase();
    toCurrLowerCase = toCurr.value.toLowerCase();
    let rate = data[fromCurrLowerCase][toCurrLowerCase];
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal}${fromCurr.value} = ${finalAmount}${toCurr.value}`
};
const updateFlag = (element) => {
    currCode = element.value; // JPY
    countryCode = countryList[currCode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};
btn.addEventListener("click", (evt) => {
    // console.log(evt);  evt contains the PointerEvent
    evt.preventDefault();
    updateExchangeRate();
});
window.addEventListener("load", () => {
    updateExchangeRate();   
})