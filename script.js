// 3.1
function square(numb){
    return numb * numb;
}
//3.2
function minutesToSeconds(numb){
    return numb * 60;
}
//3.3
function buildFullName(first,last){
    return first + " " +last;
}
//3.4
function canVote(age){
    if (age >= 18){
        return "Yes, you can vote!";
    }
    else{
        return "Not yet eligible."
    }
}
//4.1
function applyDiscount(orgin, discount){
    let dis = orgin * (discount / 100);
    return orgin - dis;
}
function FizzBuzz(numb){
    if(numb % 5 == 0 && numb % 3 == 0){
        return "FizzBuzz";
    }
    else if(numb % 3 == 0){
        return "Fizz";
    }
    else if(numb % 5 == 0){
        return "Buzz";
    }
    else{
        return numb;
    }
}