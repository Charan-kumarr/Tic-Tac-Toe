let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#newbtn");
let msgContainer=document.querySelector(".msgcontainer"); 
let msg=document.querySelector("#msg");
let scoreX = 0;
let scoreO = 0;

let scoreXDisplay = document.querySelector("#score-x");
let scoreODisplay = document.querySelector("#score-o");
let turn0=false; //playerX, playerO
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame=()=>{
turn0=false;
count=0;
enableBoxes();
msgContainer.classList.add("hide");
}
let count=0;
boxes.forEach((box) => {
     
    box.addEventListener("click",()=>{
        // console.log("BOx was clicked");
        if(turn0){//playo
            box.innerText="O";
            box.style.color = "#3498db";
            turn0=false;
        }
        else{//playX
            box.innerText="X";
            box.style.color = "#e74c3c";
            turn0=true;
        }
        box.disabled=true;
        count++;
        let iswin = checkWinner();
        if(count == 9 && !iswin){
            gameDraw();
        }
        
        
    });
});
const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;//lock dont respond more
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;//reset 
         box.innerText="";
    }
   }
const showWinner =(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    if (winner === "X") {
        scoreX++;
        scoreXDisplay.innerText = scoreX;
    } else {
        scoreO++;
        scoreODisplay.innerText = scoreO;
    }
};
const checkWinner = () =>{
    for(let pattern of winPatterns){
        console.log(pattern[0],pattern[1],pattern[2]);
         console.log(
            boxes[pattern[0]].innerText,
            boxes[pattern[1]].innerText,
            boxes[pattern[2]].innerText);
    
    let pos1Val=boxes[pattern[0]].innerText;
    let pos2Val=boxes[pattern[1]].innerText;
    let pos3Val=boxes[pattern[2]].innerText;

    if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
   if(pos1Val === pos2Val && pos2Val === pos3Val){
    showWinner(pos1Val);
    return true;
     }
    }
    
    }
   };
newgamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click", resetGame);

