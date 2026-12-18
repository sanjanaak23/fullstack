const btn= document.getElementById("b");
function colorChange(){
    let val= "0123456789ABCDEF";
    let constant="#";
    for (let i=0; i<6; i++){
        constant= constant+ val[Math.floor(Math.random()*16)];
    }
    document.body.style.backgroundColor= constant;
}



