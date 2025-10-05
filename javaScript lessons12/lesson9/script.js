let wpm = 46;

if (wpm >=60){
    console.log("Exellent");
}else if (wpm > 50){
    console.log("Good");
}else {
    console.log("Star with daily practice ");
}
const age =18;
const hasiD = true;
if (age >= 18 && hasiD) console.log("Allowed");
else console.log("Not allowed");

const points = 75; 
const grade = points >=70 ? "pass" : "Fall";
console.log("grade",grade);

 const day = 2;
 switch (day){
    case 0:
    case 6:
    console.log("Weekend");
    break;
    default:
 console.log("Weekday");
 }

 function fizzBuzz(n){
    for (let i =1; i <= n; i++){
        if(i % 15 === 0) console.log("FizzBuzz");
        else if ( i % 3 === 0) console.log("FizzBuzz");
        else if (i % 5 === 0) console.log("FizzBuzz");
        else console.log(i);
    }
 } fizzBuzz(20);