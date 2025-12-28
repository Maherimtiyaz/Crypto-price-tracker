const button = document.getElementById("btn");
const result = document.getElementById("result");
const cryptoSelect = document.getElementById("crypto");

const API_KEY = "6vizn6livazp3b5sw92y";
button.addEventListener("click", async() => {
    const crypto = cryptoSelect.value;

    try {
        result.innerText = "Loading....";

        const response = await fetch(
             `https://api.freecryptoapi.com/v1/getData?symbol=${crypto}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data)

        const price = data.symbols[0].last;
        const info = data.symbols[0];

        result.innerText = ` ${info.symbol} Price: $${info.last} 
        High: $${info.highest} 
        Low: $${info.lowest} 
        24h Change: ${parseFloat(info.daily_change_percentage).toFixed(2)}% 
        Exchange: ${info.source_exchange} 
        Updated: ${info.date} `;
  } catch (error) {
        result.innerText = "Something went wrong!";
        console.error("Error:", error.message);
  }
});