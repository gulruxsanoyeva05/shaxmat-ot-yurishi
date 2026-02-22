let ot = '<i onclick="activeStone(0, 0)" style="font-size:70px; text-align:center" class="fa-solid fa-chess-knight"></i>'


let x1 = 4
let y1 = 4


let place1=document.getElementById('k' + x1+y1)

place1.innerHTML= `<i onclick="activeStone(${x1}, ${y1})" style="font-size:70px; text-align:center" class="fa-solid fa-chess-knight"></i>`

statusOt=false
function activeStone(x1, y1) {
    document.getElementById('k'+x1+y1).style.backgroundColor="yellow"
    statusOt=true
    
}


function moveStone(x2, y2) {
    console.log(x2, y2);
    console.log(statusOt);
    
    if(statusOt) {
        if((Math.abs(x1-x2)==2 &&  Math.abs(y1-y2)==1) || (Math.abs(x1-x2)==1 &&  Math.abs(y1-y2)==2)) {
            let place2=document.getElementById('k' +x2+y2)
            place2.innerHTML= `<i onclick="activeStone(${x2}, ${y2})" style="font-size:70px; text-align:center; color:greey" class="fa-solid fa-chess-knight"></i>`
            let place1=document.getElementById(`k` + x1+y1)
            place1.innerHTML=""
            if((x1%2==1 && y1%2==1) || (x1%2==0 && y1%2==0)){
                place1.style.backgroundColor="blue"
            }else{
                place1.style.backgroundColor="white"
            }


        }
    }
    x1=x2
    y1=y2
}

if((Math.abs(x1-x2)==2 &&  Math.abs(y1-y2)==1) || (Math.abs(x1-x2)==1 &&  Math.abs(y1-y2)==2)) {
    let place2=document.getElementById('k' +x2+y2)
    place2.innerHTML=ot
    place1.innerHTML=""
    place1.style.borderRadius="10px"

}else{
    alert("o'tolmaydi")
}

