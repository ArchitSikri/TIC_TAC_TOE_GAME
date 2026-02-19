let boxes = document.querySelectorAll(".box");
let container = document.querySelector(".container")
let turnO = true;
let resetbtn = document.querySelector(".reset_btn");
let msg = document.querySelector(".winningpara");
let wp = document.querySelector(".wp")

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled=true;
        checkwinnner()

    });

    
});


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

const show_winner=(winner)=>{
    wp.innerText = `Congratulations: Winner is ${winner}`;
    msg.classList.remove("hide");
    container.classList.add("hide")
   
    
}





const checkwinnner = () => {
    for(pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val !="" && pos3val!=""){
            if(pos1val===pos2val && pos2val===pos3val){
                console.log("winner" , pos1val)
                show_winner(pos1val)
                boxes.forEach((box)=>{
                    box.disabled=true;
                })
            }


        }   
    }

}

function resetall(){
    boxes.forEach((box)=>{
        box.innerText = "";
        box.disabled=false;
        msg.classList.add("hide");
        container.classList.remove("hide");
        turnO=true;
    });
}

resetbtn.addEventListener("click", ()=>{
    resetall();
});
