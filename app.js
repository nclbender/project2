console.log("connected");

let point = 0;
let roll_button = document.querySelector("#rollButton");
roll_button.addEventListener("click",rollDice);
caption = document.querySelector("h3");
caption.innerHTML = "Point: "+point;

// Math.floor(Math.random() * 10) generates a random float between 0 and 1 then rounds down to the nearest whole number
// We need two random numbers between 1 and 7, so this does not work. There are better ways to get around this but I'm lazy
function getDice() {
    dice1 = 0;
    dice2 = 0;
    count = 0;
    while (dice1 < 1 || dice1 > 6){
        dice1 = Math.floor(Math.random() * 10);
        if(count > 10000){
            console.log("too many rolls")
            return [3,4];
        }
        count++;
    }
    while (dice2 < 1 || dice2 > 6){
        dice2 = Math.floor(Math.random() * 10);
        if(count > 10000){
            console.log("too many rolls")
            return [3,4];
        }
        count++;
    }
    console.log(dice1, dice2);
    return [dice1,dice2];
};

// Change the pictures of the dice, update point and check for wins
function rollDice(){
    dice_pics = document.querySelectorAll(".dicePic"); // 
    dices = getDice();
    dice_pics.forEach(function(picture,index){
        new_src = "./dices/dice-"+dices[index]+".png";
        picture.setAttribute("src",new_src);
    });

    // If it's the first roll
    if(point == 0){
        point = dices[0] + dices[1];
        caption.innerHTML = "Point: "+point;
        if([2,3,12].includes(point)){
            loseGame();
            return;
        }
        if([7,11].includes(point)){
            winGame();
            return;
        }
    }
    else{ // If it's the second+ roll
        if(dices[0] + dices[1] == point){
            winGame();
            return;
        }
        if(dices[0] + dices[1] == 7){
            loseGame();
            return;
        }
    };

};

// Display the cat picture from the API, say you won, and make the roll button into the replay button
function winGame(){
    document.querySelector("h2").innerHTML = "You won!";
    roll_button.removeEventListener("click",rollDice);
    roll_button.addEventListener("click",resetGame);
    roll_button.innerHTML = "Replay"
    cat_pic = document.querySelector("#catPic")

    // Fetch
    fetch("https://cataas.com/cat/says/you%20win%21%21%21%21%21%21%21%21%21%21%21%21%21%21?position=center&json=true&font=Impact&fontSize=50&fontColor=%23fff&fontBackground=none") // HTTP GET request to the url
    .then(function(response){ // After the fetch request is fulfilled,
        response.json() // Receive data as a json
        .then(function(data){ // After the response request is fulfilled
            let cat_url = data.url; 
            console.log(cat_url);
            cat_pic.setAttribute("src",cat_url);
        })
    })
}

// Say you lost, make the roll button into the replay button
function loseGame(){
    document.querySelector("h2").innerHTML = "You lost!";
    roll_button.removeEventListener("click",rollDice);
    roll_button.addEventListener("click",resetGame);
    roll_button.innerHTML = "Replay"

}

// Reset the point back to normal, make the replay button back into the roll button
function resetGame(){
    point = 0;
    document.querySelector("#catPic").setAttribute("src","");
    caption.innerHTML = "Point: "+point;
    roll_button.removeEventListener("click",resetGame);
    roll_button.addEventListener("click",rollDice);
    roll_button.innerHTML = "Roll";
    document.querySelector("h2").innerHTML = "";
}