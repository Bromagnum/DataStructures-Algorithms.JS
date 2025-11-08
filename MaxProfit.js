// Max Profit
//imagine you are buying and selling stocks thoughout the year. Your job is to find the biggest profit you could make by buying low and selling high only once

// A list of stock prices for each day [7,1,5,3,6,4]

// The diffrence between the cheapest price you could have bought the stock and the most expensive price you could have sold it later on

// const maxProfit = (prices) => {
//   let minPrice = prices[0]; // Assume the first day is cheapest to buy
//   let maxProfit = 0;

//   for (let i = 1; i < prices.length; i++) {
//     const currentPrice = prices[i];

//     //Update minimum price if the lower price is found
//     Math.min(minPrice, currentPrice);

//     const potentialProfit = currentPrice - minPrice;

//     maxProfit = Math.max(maxProfit, potentialProfit);
//   }

//   return maxProfit;
// };

// const prices = [7, 1, 5, 3, 6, 4];
// const profit = maxProfit(prices);
// console.log("Maxiimum profit: ", profit);
