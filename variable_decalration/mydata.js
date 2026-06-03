let myname = "Yashaswini"
console.log(myname);
myname = "Yashaswini kurupati"; //re-assigned the value to the var myname but we cant re declare the value
console.log(myname);
{
    let myname = "yashaswini";
    let kidname = "yuvaan";
    console.log(myname);
    console.log(kidname);   
}
console.log(myname);
console.log(kidname); //let is not supported outof block range


var name = "yashu";
console.log(name);
name = "yashaswini"; // re-assignment 
console.log(name);
var name = "bujji" // re-declaration
console.log(name);

{
    var name = "bujji"
    var kidname = "happy"
    console.log(name);
    console.log(kidname);
}
console.log(name); // var is accessible inside and out of block
console.log(kidname);

const Fathername = "gopal";
console.log(Fathername);
//Fathername = "gopal naidu"; //cant re-assign and re-declare value to const var
//console.log(Fathername);
{
    const mothername = "sujatha"
    console.log(mothername);
    const Fathername = "gopal";
    console.log(Fathername);
}
console.log(Fathername);
console.log(mothername); // out of block the var is not accesible
