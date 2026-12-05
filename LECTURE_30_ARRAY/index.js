let obj = {
    name: "sachin", // string to double kot ke andher likha jata ha na so agar string me koyi space nhi ha to double kot nhi bhi likhega to chalega 
    // "full name": "sachin patel",  // yah full name me space ha to double kot ke andhar likhe 
    age : 25,
    weight : 60,
    height : "5ft 6inch",

    // create a function
    greet: function(){
        console.log("hello how are you!");
    }
};


// // for in ka use isliye karte ha ki objedt ka properties / key print karane ke liye 
// for(let key in obj){
//     console.log(key);
//     console.log(key, " ", obj[key]);
// }


console.log(obj);
obj.greet();

// type check of object
console.log(typeof(obj));

///=====================array creation=============
let arr= [2,4,5,6,9];

//through constructor array create
 let fruits = new Array("banana","mango",3,"apple");
 console.log(fruits);

 console.log(typeof(arr));
 console.log(fruits[2]);


 //===========================================built method in array==========================================================

 let brr = new Array('sachin',3,"sunny");
 //push method --> element ko add karta ha at the last me /right side me 
 brr.push("patel");
 console.log(brr)

 //remove/pop method ---> last ka element ko remove karta ha 
 brr.pop();
console.log(brr)

//shift --> remove  the first element of the array
brr.shift()
console.log(brr)

//unshift  ---> add specific element to the begining
brr.unshift("ravat")
console.log(brr)

//sort
brr.sort()
console.log(brr);

brr.push(6,7,8);
console.log(brr);

//slice --> starting ko include karta ha aur end ko exclude karta ha 
console.log(brr.slice(2, 3));
console.log(brr);

brr.splice(1,2,"holi") // 1 ke bala index se 2 element ko remove karo aur holi insert karo
console.log(brr);


// map 
 arr = [78 ,98,60,45];

 let ans = arr.map((num) => {
    return num*num;
 })
 console.log(ans);


 // filter
   arr = [78 ,98,60,45,34,56,79];
 let evenarray = arr.filter((number) => {
    if(number%2==0){
        return true;
    }
    else{
        return false;
    }
 })
 console.log(evenarray);

//example of filter
 let num = ["sonu",7, "kumar", 3,5, null]
 let stringtype = num.filter((value) =>{
    if(typeof(value)=="string"){
      return true;
    }
    else{
        return false;
    }

 })
 console.log(stringtype);

 // reduce method

 let array = [10,20,30,40];

 let anssum = array.reduce((acc ,curr) =>{  // curr  starting me zero rahega phir current index ke value ko sum karega  phir curr sum ke equal. ho jayega 
    return acc+curr;
 });

 console.log(anssum);

 // find ondex of value
 console.log(array.indexOf(30))

 //====================================forr each loop========================
 array.forEach((value , index) =>{
    console.log("number:" ,value, "index:", index);
 })

 // length calculate 
 let length =array.length;
 console.log("length:", length);

//========for of  ka use  each character ka print karane ke liye
let fullname = "sachinpatel";
for(let val of fullname){
console.log(val);
}



// ===============================funtion with array==============

let ar = [12,34,45,56,78,90];

function getsum(ar){
    let len = ar.length;
    let sum = 0;
    for(let i=0; i<len; i++)
    {
        sum = sum + ar[i];
    }
    return sum;
}
console.log(getsum(ar));