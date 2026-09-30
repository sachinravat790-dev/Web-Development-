// for(let i=0; i<10; i++)
// {
//     console.log("sachin")
// }

// for(let i=5; i>0; i--)
// {
//     console.log(i)
// }



//break
// for(let i=0; i<=6; i++)
// {
//     if(i==4)
//         break;

//     else{
//         console.log(i);
//     }
// }

//continue
// for(let i=0; i<=6; i++)
// {
//     if(i==3)
//         continue;

//     else{
//         console.log(i);
//     }
// }

// while loop
// let i=5;
// while(i>0){
//     console.log(i)
//     i--;
// }


// // do while loop
// let i=1;
// do{
//     console.log(i);
//     //updation
//     i++;
// }
// while(i<6);







// ==========================STRING=======================
// let firstName="sachin kumar";
// let secondname="patel";
// console.log(firstName)

//concat
let op1="banana";
let op2="apple";
let str=" Hi I am software developer ";

// let op=op1+" "+op2;
// console.log(op);

// //charCodeAT
// let finalAns=`${op1} ${op2}`;
// console.log(finalAns);

//length 

console.log(op1.length)
//index
console.log(op1.indexOf("n"));
//includes
console.log(str.includes("developer"));
//slice
console.log(str.slice(1,9));
//replace
console.log(str.replace("software developer","coder"));
//trim
console.log(str.trim("Hi I am software developer"));
//split
console.log(str.split(","));
//charAT
console.log(str.charAt(9));
//uppercase
console.log(str.toUpperCase());
//lower
console.log(str.toLowerCase());