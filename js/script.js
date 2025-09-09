// var allProducts=document.querySelectorAll(".minue1 li");
// var div1=document.querySelector("#div1");
// var btn1=document.querySelector("#showCalorise");
// var div2=document.querySelector("#div2");
// var total=0;
// allProducts.forEach(function(item){
//     item.onclick=function(){
//         total += +(item.getAttribute("cal"))
//         div1.innerHTML += item.textContent + "/"
//         if(div1.innerHTML !=""){
//           btn1.style.display="block";
//           btn1.style.width="200px";
//           btn1.style.height="50px";
//           btn1.style.backgroundColor="gray";
//           btn1.style.color="green";
//           btn1.style.fontSize="20px";
//           btn1.style.marginLeft="110px";

//         }
//     }
// })
// btn1.onclick= function(){
//     div2.innerHTML="The  total calloris "+total;
// }

var allProducts = document.querySelectorAll(".minue1 li");
var div1 = document.querySelector("#div1");
var btn1 = document.querySelector("#showCalorise");
var div2 = document.querySelector("#div2");
var audio = document.getElementById("alertSound");

var total = 0;
var threshold = 500;
var isPlaying = false;


function checkAudioTrigger() {
    if (total > threshold && !isPlaying) {
        audio.volume = 0.25;
        audio.play();
        isPlaying = true;
    }

    if (isPlaying) {
        if (total > 1000) {
            audio.volume = 1;
            alert("لقد تجاوزت الجد المسموح احذف بعض العناصر ");
        } else if (total > 750) {
            audio.volume = 0.75;
            body.style.background="#e89090ff"
        } else if (total > threshold) {
            audio.volume = 0.25;
            body.style.background="#f5f59fff"

        }
    }

    if (total <= threshold && isPlaying) {
        audio.pause();
        audio.currentTime = 0;
        isPlaying = false;
        body.style.background="#f7f7f7"
    }
}


allProducts.forEach(function(item){
    item.addEventListener("click", function(){
        var cal = +(item.getAttribute("cal"));
        total += cal;

        // إنشاء عنصر جديد
        var span = document.createElement("span");
        span.textContent = item.textContent + " / ";
        span.setAttribute("cal", cal);
        span.style.cursor = "pointer";
        span.style.color = "red";
        span.style.marginRight = "5px";

        // حدث الحذف
        span.addEventListener("click", function(){
            total -= +(span.getAttribute("cal"));
            div1.removeChild(span);
            checkAudioTrigger();
        });

        div1.appendChild(span);

        // إظهار الزر
        btn1.style.display = "block";
        btn1.style.width = "200px";
        btn1.style.height = "50px";
        btn1.style.backgroundColor = "gray";
        btn1.style.color = "green";
        btn1.style.fontSize = "20px";
        btn1.style.marginLeft = "110px";

        checkAudioTrigger();
    });
});

btn1.addEventListener("click", function(){
    div2.innerHTML = "The total calories: " + total;
});
let body=document.querySelector(".body");
let b_h1=document.getElementById("b_h1");
let minue1=document.querySelector(".accordion-body");
let line=document.getElementById("line");
let card_line=document.getElementById("card_line");
let card_bg=document.getElementById("card_bg")
var right_now= new Date();
if(right_now.getHours()<=7){
    body.style.background="black";
    card_bg.style.background="black";
    minue1.style.background="black";
    b_h1.style.color="white";
    line.style.color="white";
    card_line.style.color="white";
}
