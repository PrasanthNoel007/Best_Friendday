let score = 0;

const questions = [

{
question:"Who is the cutest boyfriend ever? 😎",
options:[
{text:"Prasanth ❤️",score:25},
{text:"Definitely Prasanth ❤️",score:25},
{text:"Obviously Prasanth ❤️",score:25}
]
},

{
question:"Who makes you smile the most? 😊",
options:[
{text:"Prasanth ❤️",score:25},
{text:"My Best Friend ❤️",score:20},
{text:"My Favorite Person ❤️",score:25}
]
},

{
question:"Would you choose him in every lifetime? 🌎",
options:[
{text:"YES YES YES ❤️",score:25},
{text:"100% ❤️",score:25},
{text:"Forever ❤️",score:25}
]
},

{
question:"What is he to you? 🥰",
options:[
{text:"Best Friend ❤️",score:25},
{text:"Lover ❤️",score:25},
{text:"Everything ❤️",score:25}
]
}

];

let current = 0;

function loadQuestion(){

document.getElementById("question").innerHTML =
questions[current].question;

let html="";

questions[current].options.forEach(option=>{

html += `
<button class="option"
onclick="selectAnswer(${option.score})">
${option.text}
</button>
`;

});

document.getElementById("options").innerHTML=html;

}

function selectAnswer(points){

score += points;

current++;

if(current < questions.length){

loadQuestion();

}
else{

localStorage.setItem("loveScore",score);

window.location.href="result.html";

}

}

loadQuestion();