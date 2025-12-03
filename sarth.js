// let name =prompt("enter ur score ");
// console.log(name);

/*if(name>=80 && name<=100){
    console.log(" A");

}
else if(name>100 || name<0){
     console.log("Invalid Input");
}
else if(name>=70 && name<=89){
     console.log("B");
}

else if(name>=60 && name<=69){
     console.log("C");
}

else if(name>=70 && name<=89){
     console.log("D");
}
else
    console.log("F");
*/

// for(let name=0;name<=100;name++){
//     if(name%2==0){
//         console.log(name);
//     }

// }
// for(let i=0;;i++){
    
// let guess=prompt("Enter the no: ")
// let RandomNo=Math.floor(Math)+1;
// console.log(RandomNo);
// if(guess==RandomNo){
//     console.log("Thnak you y" )

//    break;
// }
// else
//     console.log("geuss the no again  ur no is :"+ guess)
// }

let E="Sarth";
let A="Sakshi is jealous of  bestfriend because she likes sarthak"

console.log(`${E} likes ${A}`);


console.log(`${E.toUpperCase()} likes ${A.toLowerCase()}${A.trimEnd()}`);
console.log(A.slice(11,21)+A.concat(E))
let Ashi=A.replace("bestfriend","ashi");

console.log(Ashi.charAt(0));

// let inp=prompt("enter the full name :")
// let x="2";
// let y=" love sarthak";
// let final=x.concat(inp);
// console.log(final.concat(y));

let Krish_Gopiya=["sakshi ","harshu","anchal","shruti","nimisha","pratiksha","vedanti","soumya","titiksha"];
console.log(Krish_Gopiya[6])
for(let i of Krish_Gopiya){
     console.log(i);
}

let marks=[86,78,64,64,3,56,3,23,45];
for(let i of marks){

}
let sum=0;
for(let i=0;i<marks.length;i++){
     sum= sum+ marks[i];


}

let avg= sum/marks.length;
console.log(avg);

let marks1=[250,645,300,900,50];
for(let i=0;i<marks1.length;i++){
     let dis=marks1[i]*0.1;
     let fp=marks1[i]-dis;
     marks1[i]=fp;
}
 console.log(marks1);
Krish_Gopiya.push("ashi");
console.log(Krish_Gopiya);
Krish_Gopiya.pop();
console.log(Krish_Gopiya);
console.log(Krish_Gopiya.toString());
Krish_Gopiya.unshift("harshuuuu");
console.log(Krish_Gopiya);
console.log(Krish_Gopiya.shift());
console.log(Krish_Gopiya);

console.log(Krish_Gopiya.splice(2,4));
console.log(Krish_Gopiya);

console.log(Krish_Gopiya.slice(2,3));
console.log(Krish_Gopiya);

let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
console.log(companies.shift());
console.log(companies);
console.log(companies.splice(1,1,"Ola"));
console.log(companies);
companies.push("Amazon");
console.log(companies);
let a=89,b=90
let a1= add1(a,b);
console.log(a)
function add1(a,b){
     return a+b
}

let add=(a,b)=> {return a+b}
console.log(add(a,b))

let str=prompt("enter the  String");
let s=vowel(str)
console.log(s);
function vowel(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    let ch = str.charAt(i);
    if (
      ch === "a" || ch === "A" ||
      ch === "e" || ch === "E" ||
      ch === "i" || ch === "I" ||
      ch === "o" || ch === "O" ||
      ch === "u" || ch === "U"
    ) {
      count++;
    }
  }
  return count;
}
