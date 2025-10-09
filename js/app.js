const playerName = "Simon";
let playerAge = 32;
let rightHand = false;
let leftHand = true;

console.log("Welcome, " + playerName + "!");

function checkEligibility(age) {
  return age < 12 ? "Too young to start the adventure" : "You are ready for the quest!";
}

console.log(checkEligibility(playerAge));

function checkEquipment(right, left) {
  if (right == true && left == true) {
    console.log("You are armed with a sword and shield!")
  } else if (right == true) {
    console.log("You only have a sword!")
  } else {
    console.log("You only have a shield!")
  }
}

checkEquipment(rightHand, leftHand);

if (playerAge < 12) {
  console.log("You start in the house")
} else if (playerAge > 12 && playerAge < 18) {
  console.log("You start in beginners forest")
} else {
  console.log("You start in the dark dungeon")
}

function rollDice() {
  const messages = {
    1: "A goblin charges; you cut it down.",
    2: "An ogre swings; your shield blocks.",
    3: "A snake coils; your sword severs it.",
    4: "A harpy dives; you strike upward.",
    5: "A golem stomps; you shatter its leg.",
    6: "A phantom knight appears; you break its armor."
  }
  let diceRoll = Math.ceil(Math.random() * 6);

  return "You rolled a " + diceRoll + ". " + messages[diceRoll];
}
console.log(rollDice());


const customerName = "Simon";
let customerAge =32;
let hasCash = true;
let hasCard = false;

console.log("Welcome, " + customerName + "!");


function checkAge(howOld){
  return howOld < 12
    ? "Too young for coffee, maybe try hot chocolate!"
    : "You can order coffee!"
}
console.log (checkAge(customerAge));



if (customerAge < 12){
  console.log("Here is your hot chocolate.")
}else if (customerAge >= 12 && customerAge < 18){
  console.log("Here is your small latte.")
}else{
  console.log("Here is your large cappuccino")
}



function choosePayment(cash, card){
  if (cash == true){
    console.log("You paid with cash.")
  }else if (card == true){
    console.log("You paid with card.")
  }else{
    console.log("You have no way to pay!")
  }
}
choosePayment(hasCash, hasCard);


