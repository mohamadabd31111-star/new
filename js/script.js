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
function scrollToMiddle() {
      const middle = document.body.scrollHeight *0.25;
      window.scrollTo({
        top: middle,
        behavior: 'smooth'
      });
    }
    function scrollY() {
      const middle = document.body.scrollHeight *0.75;
      window.scrollTo({
        top: middle,
        behavior: 'smooth'
      });
    }
    function scrollY1() {
      const middle = document.body.scrollHeight *1;
      window.scrollTo({
        top: middle,
        behavior: 'smooth'
      });
    }
var allProducts = document.querySelectorAll(".minue1 li");
var div1 = document.querySelector("#div1");
var btn1 = document.querySelector("#showCalorise");
var div2 = document.querySelector("#div2");
var audio = document.getElementById("alertSound");
var body = document.querySelector(".body");

var total = 0;
var totalCalories = 0;
var isPlaying = false;

// دالة حساب السعرات اليومية
function calculateCalories() {
  let age = +document.getElementById("age").value;
  let height = +document.getElementById("height").value;
  let weight = +document.getElementById("weight").value;
  let gender = document.getElementById("gender").value;
  let activity = +document.getElementById("activity").value;

  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  totalCalories = Math.round(bmr * activity);
  document.getElementById("result").textContent = `احتياجك اليومي من السعرات هو: ${totalCalories} سعرة حرارية`;
}

// دالة التحقق من تجاوز السعرات
function checkAudioTrigger() {
    if (totalCalories === 0) return;
  if (total > totalCalories && !isPlaying) {
    audio.volume = 0.25;
    audio.play();
    isPlaying = true;
  }

  if (isPlaying) {
    if (total > totalCalories + 500) {
      audio.volume = 1;
      alert("لقد تجاوزت الحد المسموح، احذف بعض العناصر");
      body.style.background = "#ff0000"; // أحمر قوي
    } else if (total > totalCalories + 250) {
      audio.volume = 0.75;
      body.style.background = "#e89090ff"; // أحمر فاتح
    } else if (total > totalCalories) {
      audio.volume = 0.25;
      body.style.background = "#f5f59fff"; // أصفر
    }
  }

  if (total <= totalCalories && isPlaying) {
    audio.pause();
    audio.currentTime = 0;
    isPlaying = false;
    body.style.background = "#f7f7f7"; // خلفية طبيعية
  }
}

// التعامل مع اختيار العناصر
allProducts.forEach(function(item) {
  item.addEventListener("click", function() {
    var cal = +(item.getAttribute("cal"));
    total += cal;

    var span = document.createElement("span");
    span.textContent = item.textContent + " / ";
    span.setAttribute("cal", cal);
    span.style.cursor = "pointer";
    span.style.color = "red";
    span.style.marginRight = "5px";

    span.addEventListener("click", function() {
      total -= +(span.getAttribute("cal"));
      div1.removeChild(span);
      checkAudioTrigger();
    });

    div1.appendChild(span);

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

// زر عرض السعرات
btn1.addEventListener("click", function() {
  div2.innerHTML = "The total calories: " + total;
});

// تغيير الخلفية حسب الوقت
let b_h1 = document.getElementById("b_h1");
let minue1 = document.querySelector(".accordion-body");
let line = document.getElementById("line");
let card_line = document.getElementById("card_line");
let card_bg = document.getElementById("card_bg");
var right_now = new Date();
if (right_now.getHours() <= 7) {
  body.style.background = "black";
  card_bg.style.background = "black";
  minue1.style.background = "black";
  b_h1.style.color = "white";
  line.style.color = "white";
  card_line.style.color = "white";
}
