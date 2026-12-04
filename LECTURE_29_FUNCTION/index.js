// //// whithout parameter
// //function define 
// function sayMYName(){
//     console.log("sachin patel")
// }

// //now call the function
// sayMYName();


// function printCounting(){
//     for(let i=1; i<=100; i++)
//     {
//         console.log(i);
//     }
// }

// printCounting();

// ==============================with parameter ===========

// function printnumber(num)
// {
//     console.log("print number:", num);
// }
// printnumber(10);

//========================= multiple parameter in the function=================
// function average(num1,num2){
//     let avg =(num1 +num2)/2;
//     console.log("average:",avg)
// }
// average(5,8)

// //=============return function ==================
// function getSum(a,b,c){
//     let sum = a+b+c;
//     return sum;
// }
// let ans = getSum(1,3,4);
// console.log("printing sum:",ans)

// function getname(firstname, lastname){
//     let fullname = firstname + " " +lastname;
//     return fullname;

//     //unreachable statements --> return ke  niche koyi statement likhoge to run nhi hoga 
//     let a =89;
//     let b=45;
//     let sum= a+b;
//     console .log(sum);
//}
// let fullname = getname("sachin" ,"kumar")
//let fullname = getname("7" ,"kumar") // 7 ko ho string treatment kar lenga 
// let fullname = getname("8" ,"9")
// console.log("full name is:", fullname)


//=========================================. Function Declaration=========
function getmultiplay(a,b){
    let multiplay = a*b;
    return multiplay;
};

let res =getmultiplay(4,5);
console.log(res);

//==============================================Function Expression==============

const subtract = function(a,b){
    return a-b;
};
console.log(subtract(10,5));

let sqaurenumber = function(num){
    return num**2;
};
console.log(sqaurenumber(3));