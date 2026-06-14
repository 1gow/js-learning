console.log("Hello, I am learning JavaScript!");

let myName = "Gowri";
let myAge = "25" ; 
let work = "I am working at A2B" ; 
let nextYearAge = myAge + 1;


const tripStatus ='active';
const fare = 52.30;
const paymentStatus = false;
const code = null;

const meterFare = 11.30;
const flagFall = 6.30;
const extras =5.30;
const totalFare = meterFare + flagFall + (extras * 6);
const discount = meterFare < 10 ;

const maxi = 100;

//const Birthday ="15/10/2010"
//const age = someCode (Birthday);

console.log("My name is " + myName);

console.log (work + "for 5 years");
console.log("I am " + myAge + " years old");

console.log("Next year I will be " + nextYearAge);
console .log ("I will be move this company before next year") ;

console.log( "The type of Trip Status is " + typeof tripStatus);
console.log(`The type of fare is ` + typeof fare);
console.log(typeof paymentStatus);
console.log(typeof code);

console.log (`The total trip fare is ` + totalFare);
console.log (discount); 

if(meterFare > maxi){console .log("Fare is valid"); }
else {console.log(`Fare is Invalid since the amount is higher than maximum`);}

const fareAmount = [5.00,45.30,66.20,1.30,9.10];

for(let i=0; i< fareAmount.length;i++ )
{
    if (fareAmount[i] >= 10.00)
        {
            console.log("Good! The fare is " + fareAmount[i] );

        }
        else
            {
                console.log("Low fare amoutnt " + fareAmount[i]);

            }
}
