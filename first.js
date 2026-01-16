// let variable = "I am a variable";
// console.log(variable);
// let a = 5;
// let bool = true;


// let fruits = [
//    {
//     name : "mango",
//     color : "yellow",
//     taste : "sweet"},

//     {
//     name : "apple",
//     color : "red",
//     taste : "sweet"}

// ]


// console.log(fruits[0].taste);

// let x = 4;
// console.log(x);

// for(let z = 1 ; z<4 ; z++){
// if(x>5){
//     console.log("greater");
// } else {
//     console.log("smaller")
// }
// x++;
// }


// while(x<9){
//     console.log(x);
//     x++;
// }


// for(let i =1; i < 6 ; i++){
//     let row = "";
//     let space = "";
//     // for(let k = 8-i; k>i ; k--){
//     //    space += "_";
//     // }
//     // console.log(space);

    
    
// }


// ____*
// ___* *
// __* * *
// _* * * * *

    // for(let i = 0 ; i<6;i++){
    //     let space = "";
    //     for(let j = i; j <= 0; j--){
    //         space+="_";
    //     }     
    //     console.log(space);
    // }

    for(let j = 1; j < 6; j++){
    let row = "";
      for(let k = 5; k > j ;k--)
      {
        row+="_";
      }  
      for(let l = 1;l < j;l++){
        row+="* ";
      }      
      console.log(row);
    }
    // console.log("\n");
