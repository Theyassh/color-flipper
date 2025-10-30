let button = document.getElementById("flipper");
let color = document.getElementById("color_code");

button.addEventListener('click',(thefunction))

function thefunction(){
   
    let randomcolor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomcolor;
    color.innerHTML = randomcolor;

}


