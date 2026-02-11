// ---- OLD VARIABLES (KEPT) ----
let time = 1500;
let interval;
let running = false;

let totalMinutes = 0;
let goal = 0;

let xp = 0;
let streak = 0;

let tasks = [];

// ---- TIMER FUNCTIONS (KEPT) ----

function updateTimer(){
let m=Math.floor(time/60);
let s=time%60;
document.getElementById("timer").innerHTML=
m+":"+(s<10?"0"+s:s);
}

function setMode(m){
if(m=="pomodoro") time=1500;
if(m=="short") time=300;
if(m=="long") time=900;
updateTimer();
}

function startTimer(){

if(running) return;

running=true;

interval=setInterval(()=>{

if(time>0){
time--;
updateTimer();
}
else finish();

},1000);
}

function pauseTimer(){
clearInterval(interval);
running=false;
}

// ---- SESSION COMPLETE (KEPT + UPGRADED) ----

function finish(){

pauseTimer();

totalMinutes+=25;
xp+=10;
streak++;

notify("Session Completed!");

updateGoal();
updateAnalytics();
drawGraph();

save();
confetti();
}

// ---- GOAL SYSTEM (KEPT) ----

function setGoal(){
goal=parseInt(
document.getElementById("goalInput").value
)*60;

save();
updateGoal();
}

function updateGoal(){

if(goal==0) return;

let percent=(totalMinutes/goal)*100;

document.getElementById("progressBar")
.style.width=percent+"%";

document.getElementById("goalStatus")
.innerHTML=totalMinutes+"/"+goal+" minutes";

if(percent>=100)
notify("Goal Completed!");
}

// ---- TASKS (KEPT) ----

function addTask(){

let t=document.getElementById("taskName").value;
let c=document.getElementById("category").value;

tasks.push(t+" - "+c);

showTasks();
save();
}

function showTasks(){

let l=document.getElementById("taskList");
l.innerHTML="";

tasks.forEach(t=>{
let li=document.createElement("li");
li.innerHTML=t;
l.appendChild(li);
});
}

// ---- ANALYTICS (UPGRADED) ----

function updateAnalytics(){

document.getElementById("total")
.innerHTML="Total Minutes: "+totalMinutes;

document.getElementById("xp")
.innerHTML="XP: "+xp;

let b="Beginner";

if(xp>100) b="Focused Learner";
if(xp>200) b="Study Master";

document.getElementById("badge")
.innerHTML="Badge: "+b;

document.getElementById("streak")
.innerHTML="Streak: "+streak;
}

// ---- REAL GRAPH (NEW) ----

function drawGraph(){

let c=document.getElementById("graph");
let ctx=c.getContext("2d");

ctx.fillStyle="white";
ctx.fillRect(0,0,300,200);

ctx.fillStyle="blue";

ctx.fillRect(50,200-totalMinutes/2,50,totalMinutes/2);
}

// ---- VOICE COMMANDS (NEW) ----

function voice(){

let r=new webkitSpeechRecognition();

r.onresult=function(e){

let cmd=e.results[0][0].transcript;

if(cmd.includes("start")) startTimer();
if(cmd.includes("pause")) pauseTimer();
if(cmd.includes("goal")) setGoal();
};

r.start();
}

// ---- PWA INSTALL (NEW) ----

let deferred;

window.addEventListener("beforeinstallprompt",
e=>{
deferred=e;
});

function installApp(){
if(deferred) deferred.prompt();
}

// ---- OFFLINE MODE (NEW) ----

if('serviceWorker' in navigator){
navigator.serviceWorker.register('sw.js');
}

// ---- NOTIFICATIONS (KEPT) ----

function notify(msg){

if("Notification" in window){
Notification.requestPermission();
new Notification(msg);
}
}

// ---- IMAGE REPORT CARD (NEW) ----

function generateImage(){

let div=document.getElementById("imageReport");

div.innerHTML=
"<h3>Report</h3>"+
"<p>Minutes: "+totalMinutes+"</p>"+
"<p>XP: "+xp+"</p>"+
"<p>Streak: "+streak+"</p>";
}

// ---- AI SUGGESTIONS (KEPT) ----

function aiSuggest(){

let msg="";

if(totalMinutes<60)
msg="Try studying more daily";

else if(totalMinutes<120)
msg="Good progress!";

else
msg="You are super productive!";

document.getElementById("ai").innerHTML=msg;
}

// ---- THEME (KEPT) ----

function toggleTheme(){
document.body.classList.toggle("light");
}

// ---- SAVE / LOAD (KEPT) ----

function save(){

localStorage.setItem("minutes",totalMinutes);
localStorage.setItem("xp",xp);
localStorage.setItem("streak",streak);
localStorage.setItem("goal",goal);
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function load(){

totalMinutes=parseInt(localStorage.getItem("minutes")||0);
xp=parseInt(localStorage.getItem("xp")||0);
streak=parseInt(localStorage.getItem("streak")||0);
goal=parseInt(localStorage.getItem("goal")||0);

tasks=JSON.parse(
localStorage.getItem("tasks")||"[]"
);

showTasks();
updateGoal();
updateAnalytics();
drawGraph();
}

// ---- CONFETTI EFFECT (KEPT) ----

function confetti(){
document.body.style.background="purple";
setTimeout(()=>{
document.body.style.background="#0b132b";
},500);
}

window.onload=()=>{
load();
updateTimer();
};
