// Find all the even numbers from 78 to 98.
let num=78;
let count= 0;
while (num<=98) {
    if (num%2==0) {
        console.log("the "+num +" is Even");
        count++;
    } 
     num++;   
}
console.log(count+ " times find the even number from 78 to 98");