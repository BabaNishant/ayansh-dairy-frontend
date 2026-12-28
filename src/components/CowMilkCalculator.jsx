console.log("CowMilkCalculator file loaded!");
const cows = [
    { id: 1, name: "Ganga", milk: 12 },
    { id: 2, name: "Jamuna", milk: 15 },
    { id: 3, name: "Radha", milk: 10 },
    { id: 4, name: "Sita", milk: 14 },
    { id: 5, name: "Gauri", milk: 9 }
];


export function calculateTotalMilk(cows){
    var totalMilk=0;
for(let i=0;i<cows.length;i++){
    totalMilk=totalMilk+cows[i].milk;
}
console.log("Total milk production today: "+totalMilk)
return totalMilk;
}
calculateTotalMilk(cows)
export function getHighMilkCows(cows){
    
    const cowsHigh=[];
    for(let i=0;i<cows.length;i++){
   if(cows[i].milk>10){
    cowsHigh.push(cows[i])

   }
}
console.log(cowsHigh);
}
getHighMilkCows(cows);

export function dailyRevenue(cows){

let totalMilkProd=calculateTotalMilk(cows);
let dailyRevenue=totalMilkProd*55;
console.log("Daily revenue "+dailyRevenue)
}
dailyRevenue(cows);