let btc = document.querySelector("#bitcoin");
let eth = document.querySelector("#ethereum");
let dog = document.querySelector("#dogecoin");
async function getPrice() {
  try {
    let res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=inr",
    );
    let data = await res.json();
    btc.innerText = data.bitcoin.inr;
    eth.innerText = data.ethereum.inr;
    dog.innerText = data.dogecoin.inr;
  } catch (error) {
    console.log("Error fetching price:", error);
    btc.innerText = "Error";
    eth.innerText = "Error";
    dog.innerText = "Error";
  }
}
getPrice();
