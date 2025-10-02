// let q = 1;
// let m = 2;
// let b = q + m;
// console.log(b)


// function sqrootBsqrd4ac(a,b,c) {
//     let result = b**2 - 4*a*c;
//     return Math.sqrt(result)
// }

// function solveQuad(a,b,c) {
//     let solved = sqrootBsqrd4ac(a,b,c);
//     let x1 = (-b + solved)/2*a;
//     let x2 = (-b - solved)/2*a;
//     return[x1,x2];
// }

// console.log(solveQuad(1,2,1))


// fn = 3;
// gn = 2;

// if (fn > gn) {
//     console.log("fn is greater than gn")
// }
// else if (fn == gn) {
//     console.log("gn is equal to fn")
// }
// else{
//     console.log("gn is greater than fn")
// }



//     let num1 = prompt('Enter first digit:');
//   let operator = prompt('Enter the operator(+,-,*,/):');
//   let num2 = prompt('Enter second digit:');
//   if (operator == "+" ) {
//         add()
//   }
//   else if (operator == "-" ) {
//         subtract()
//   }
//   else if (operator == "*" ) {
//         multiply()
//   }
//   else if (operator == "/" ) {
//         divide()
//   }
//   else{
//     alert("invalid")
//   }


// function add() {
//     let result = num1 + num2;
//     alert(result)
// }
// function subtract() {
//     let result = num1 - num2;
//     alert(result)
// }
// function multiply() {
//     let result = num1 * num2;
//     alert(result)
// }
// function divide() {
//     let result = num1 / num2;
//     alert(result)
// }




// function dailyOne() {
//     let dailyOne = prompt('Are you sure you want to proceed with the plan of N50: Enter 1 if YES and 2 if NO');
//     if (dailyOne == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (dailyOne == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 
// function dailytwo() {
//     let dailyOne = prompt('Are you sure you want to proceed with the plan of N100: Enter 1 if YES and 2 if NO');
//     if (dailyOne == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (dailyOne == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function weeklyOne() {
//     let weeklyOne = prompt('Are you sure you want to proceed with the plan of N200: Enter 1 if YES and 2 if NO');
//     if (weeklyOne == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (weeklyOne == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function weeklyTwo() {
//     let weeklyTwo = prompt('Are you sure you want to proceed with the plan of N300: Enter 1 if YES and 2 if NO');
//     if (weeklyTwo == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (weeklyTwo == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function monthlyOne() {
//     let monthlyOne = prompt('Are you sure you want to proceed with the plan of N1000: Enter 1 if YES and 2 if NO');
//     if (monthlyOne == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (monthlyOne == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function monthlyTwo() {
//     let monthlyTwo = prompt('Are you sure you want to proceed with the plan of N2000: Enter 1 if YES and 2 if NO');
//     if (monthlyTwo == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (monthlyTwo == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// }

// function hotOne() {
//     let hotOne = prompt('Are you sure you want to proceed with the plan of N1500: Enter 1 if YES and 2 if NO');
//     if (hotOne == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (hotOne == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function hotTwo() {
//     let hotTwo = prompt('Are you sure you want to proceed with the plan of N3000: Enter 1 if YES and 2 if NO');
//     if (hotTwo == 1) {
//         alert('Your subscription is successful')
//     }
//     else if (hotTwo == 2){
//         alert('You have cancelled this subscription enter *312# to start again')
//     }
//     else {
//         alert('incorrect option')
//     }
// } 


// function dailyPlan() {
//     let dailyPlan = prompt('choose plan: (1)N50 for 40mb, (2)N100 for 100mb');
//     if (dailyPlan == 1) {
//        return dailyOne();
//     }
//     else if (dailyPlan == 2){
//         return dailytwo();
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function weeklyPlan() {
//     let weeklyPlan = prompt('choose plan: (1)N200 for 250mb, (2)N300 for 1gb');
//     if (weeklyPlan == 1) {
//        return weeklyOne();
//     }
//     else if (weeklyPlan == 2){
//        return weeklyTwo();
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function montlyPlan() {
//     let montlyPlan = prompt('choose plan: (1)N1000 for 1.6gb, (2)N2000 for 2.8gb');
//     if (montlyPlan == 1) {
//         return monthlyOne();
//     }
//     else if (montlyPlan == 2){
//         return monthlyTwo();
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function hotDeals() {
//     let hotDeals = prompt('choose plan: (1)N1500 for 6gb, (2)N3000 for 20gb');
//     if (hotDeals == 1) {
//         return hotOne();
//     }
//     else if (hotDeals == 2){
//         return hotTwo();
//     }
//     else {
//         alert('incorrect option')
//     }
// } 

// function data() {
//         let data = prompt('Enter plan:(1)Daily plan, (2)Weekly plan (3)Montly plan (4)Hot deals');
//       if (data == 1) {
        
//         return dailyPlan();
//       }
//       else if(data == 2) {
//         return weeklyPlan();
//       }
//       else if (data == 3) {
//         return montlyPlan();
//       }
//       else if (data == 4) {
//         return hotDeals();
//       }
//       else {
//           alert ('Plan not valid');
//       }
//     }
    
   
    
    
//     function rechargeCard() {
    
//               let pin = '*312#'
//               let promptpin = prompt ('Enter code for MTN subscription:');
//               if (promptpin == pin ) {
//                  return data();
//               }
//             else {
//                 alert('invalid code')
//             }
    
//         }
//     rechargeCard();


let animalName = prompt("enter animal name");
function checkAnimal() {
    if (animalName == "cat") {
        alert("meow")
    }
    else if (animalName == "dog") {
        alert("bark")
    }
    else if (animalName == "cow") {
        alert("cow")
    }
    else{
        alert("")
    }
}