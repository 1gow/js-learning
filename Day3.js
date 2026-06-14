 const name = "Gow";
 const age = 25;
 const surName = " Re";
 const base ="100";
 const extra ="10";
 const bonus ="5"
 const salary = (Number (base)+ Number (extra) + Number(bonus)) ;

let likesCoffee = true; 

console. log ("My Name is " + name + surName);
console.log ("I am " + age + " Old");
console. log ("My current sa;lary is " + salary + " Including base " + base  + " Extra" + extra , " And  Bonus " + bonus) ;
console.log ( likesCoffee + " I like Coffee");


function greet (name)
{
    return "Hellow , " + name + "!";

}

const add = (a , b, c) => a + b + c;
 
console.log(greet( name ));
console.log(add(5,8,2));



function active (likesCoffee)
{
     return "Status is " + likesCoffee + "!" ;

}


console . log (active(likesCoffee)) ;



function checkScore (score )
{
    if (score >= 86 )
    {
        return "Distinction " ;
    }
    else if (score >= 51 && score <= 85)
    {
        return "Average";
    }
    else if (score === 50 )
    {
        return "Pass";
    }

    else (score <49) 
        
        {return "Participation" ; }
}

console . log (checkScore(score=100));


const tests = ["login test", "checkout test", "search test"];

tests.forEach((test, i) => {
  //console.log(i + 1 + ". " + test);
  console.log(i + 9 + "." + test);
});

const loginTests = tests.filter(t => t.includes("login"));
console.log(loginTests);

