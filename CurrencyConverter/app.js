const BASE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json';
const dropdowns = document.querySelectorAll(".dropdown select");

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
    
}