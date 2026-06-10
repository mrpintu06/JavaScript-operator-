// even and odd numbers
/*** 
let even = "This is an even number";
let odd = "This is an odd number";
for(let i = 0; i<50;i++){
    if(i%2==0){
        console.log(i+"even");
} else {
        console.log(i+"odd");
}
}  */

// prime numbers
let Isprime = true;
for(let i = 2; i<100;i++){
    Isprime = true
    for(let j = 2; j<i;j++){
        if(i%j==0){
            Isprime = false;  
            break;
        }
    }
    if(Isprime){
        console.log(i+" is a prime number");
    }
}