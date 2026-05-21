var n = 10;

for(var i = 0; i<n; i++)
{
    console.log(i);
}


// loop For of
var arr = [1,2,34,3]

for(var i of arr){
    console.log(i);
}


var str = 'hello';
for(var i of str){
    console.log(i);
}


var obje1 = {
    name:' jhon',
    age: 30,
    city: 'New York',

}

for(var key in obje1){
    console.log(key + ' : ' + obje1[key]);
}



var obj2 = "rahul rathore"

var cap = obj2.charAt(0).toUpperCase() + obj2.slice(0)
console.log(cap)