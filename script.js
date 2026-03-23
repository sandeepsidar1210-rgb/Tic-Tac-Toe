let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#new_btn");
let msg = document.querySelector("#msg");
let msgcontainer = document.querySelector(".msg-container");

let turn0 = true ; //playerX, player0

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetgame =()=>{
        turn0 = true;
        enableboxes();
        msgcontainer.classList.add("hide")

}

const disableboxes=() =>{
    for (let box of boxes){
        box.disabled = true;
    }
}

const enableboxes=()=>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText =""
    }
}

const showwinner = (winner) =>{
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide")
    newgamebtn.classList.remove("hide1");
    disableboxes();
}

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked !");
        if (turn0){
            box.innerText = 'O'
            box.classList.add("o")
            turn0 = false
        }
        else{
            box.innerText ='X'
            box.classList.add("x");
            turn0 = true
        }
        box.disabled = true;

        checkwinner();
    });
});


const checkwinner = () => {
    for (let pattern of winPatterns){
        pos1val = boxes[pattern[0]].innerText;
        pos2val = boxes[pattern[1]].innerText;
        pos3val = boxes[pattern[2]].innerText;

        if( pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val == pos2val && pos2val == pos3val){
                console.log("winner", pos1val)
                showwinner(pos1val)
            }
        }
    }

};

newgamebtn.addEventListener("click", resetgame)
reset.addEventListener("click", resetgame)