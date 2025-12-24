
function sumevenodd(num) {
  let sumeven = 0;
  let sumodd = 0;

  for (let i = 0; i <= num; i++) {
    if (i % 2 === 0) {
     sumeven  += i; 
    } else {
    sumodd += i; 
    }
  }

  alert(sumodd , sumeven);
  console.log(sumodd );
 
  
  document.write( sumeven );
}


let Input = prompt("Enter a number:");
rInput = Number(userInput);

sumevenodd(userInput);