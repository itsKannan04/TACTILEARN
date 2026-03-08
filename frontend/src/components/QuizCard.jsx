
import React, { useEffect, useState } from "react";

/* ---------------- BRAILLE MAP ---------------- */

const brailleMap = {
a:"⠁",b:"⠃",c:"⠉",d:"⠙",e:"⠑",
f:"⠋",g:"⠛",h:"⠓",i:"⠊",j:"⠚",
k:"⠅",l:"⠇",m:"⠍",n:"⠝",o:"⠕",
p:"⠏",q:"⠟",r:"⠗",s:"⠎",t:"⠞",
u:"⠥",v:"⠧",w:"⠺",x:"⠭",y:"⠽",
z:"⠵"," ":" "
};

const textToBraille = (text)=>{
return text
.toLowerCase()
.split("")
.map(c=>brailleMap[c] || "")
.join("");
};

/* ---------------- QUESTIONS ---------------- */

const questions = [

{
q:"What is the capital of India?",
options:["Mumbai","New Delhi","Chennai","Kolkata"],
answer:1
},

{
q:"Which planet is known as the Red Planet?",
options:["Earth","Mars","Venus","Jupiter"],
answer:1
},

{
q:"Who invented the telephone?",
options:["Albert Einstein","Isaac Newton","Alexander Graham Bell","Nikola Tesla"],
answer:2
},

{
q:"Which is the largest ocean on Earth?",
options:["Indian Ocean","Atlantic Ocean","Pacific Ocean","Arctic Ocean"],
answer:2
},

{
q:"Which country is known as the Land of the Rising Sun?",
options:["China","Japan","Thailand","South Korea"],
answer:1
},

{
q:"Who wrote the national anthem of India?",
options:["Rabindranath Tagore","Subramania Bharathi","Mahatma Gandhi","Bankim Chandra Chatterjee"],
answer:0
},

{
q:"Which gas do plants absorb from the atmosphere?",
options:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],
answer:2
},

{
q:"Which is the tallest mountain in the world?",
options:["Mount Everest","K2","Kangchenjunga","Makalu"],
answer:0
},

{
q:"Which is the fastest land animal?",
options:["Lion","Cheetah","Horse","Tiger"],
answer:1
},

{
q:"Which device is used to measure temperature?",
options:["Barometer","Thermometer","Hygrometer","Altimeter"],
answer:1
}

];

/* ---------------- COMPONENT ---------------- */

const QuizCard = () => {

const [index,setIndex] = useState(0);
const [selected,setSelected] = useState(null);
const [braille,setBraille] = useState("");
const [feedback,setFeedback] = useState("");

const question = questions[index];

/* ---------- SPEECH FUNCTION ---------- */

const speak = (text)=>{

const speech = new SpeechSynthesisUtterance(text);
speech.lang="en-US";

window.speechSynthesis.cancel();
window.speechSynthesis.speak(speech);

};

/* ---------- READ QUESTION ---------- */

const speakQuestion = ()=>{

let text = `Question ${index+1}. ${question.q}.
Option 1 ${question.options[0]}.
Option 2 ${question.options[1]}.
Option 3 ${question.options[2]}.
Option 4 ${question.options[3]}`;

speak(text);

};

/* ---------- BRAILLE ---------- */

const convertBraille = ()=>{

let text = question.q + " " + question.options.join(" ");
setBraille(textToBraille(text));

};

/* ---------- CHECK ANSWER ---------- */

const checkAnswer = (choice)=>{

setSelected(choice);

if(choice === question.answer){

setFeedback("Correct Answer");
speak("Correct answer");

}else{

let correct = question.options[question.answer];

setFeedback(`Incorrect. Correct answer is ${correct}`);
speak(`Incorrect. The correct answer is ${correct}`);

}

};

/* ---------- KEYBOARD ---------- */

const handleKey = (e)=>{

if(e.key==="1") checkAnswer(0);
if(e.key==="2") checkAnswer(1);
if(e.key==="3") checkAnswer(2);
if(e.key==="4") checkAnswer(3);

if(e.key==="ArrowRight"){

if(index < questions.length-1){
setIndex(index+1);
setSelected(null);
setBraille("");
setFeedback("");
}

}

if(e.key==="ArrowLeft"){

if(index > 0){
setIndex(index-1);
setSelected(null);
setBraille("");
setFeedback("");
}

}

if(e.key==="ArrowDown"){
speakQuestion();
}

if(e.key==="ArrowUp"){
convertBraille();
}

};

/* ---------- KEYBOARD LISTENER ---------- */

useEffect(()=>{

window.addEventListener("keydown",handleKey);

return ()=>{
window.removeEventListener("keydown",handleKey);
};

});

/* ---------- AUTO SPEAK QUESTION ---------- */

useEffect(()=>{
speakQuestion();
},[index]);

/* ---------------- UI ---------------- */

return(

<div className="max-w-3xl mx-auto mt-10 bg-slate-900 p-8 rounded-xl">

<h2 className="text-2xl font-bold mb-6 text-center">
Accessible Quiz
</h2>

<p className="text-gray-400">
Question {index+1} / {questions.length}
</p>

<p className="text-xl text-white mt-2 mb-6">
{question.q}
</p>

<div className="grid gap-4">

{question.options.map((opt,i)=>(
<div
key={i}
className={`p-4 rounded-lg border
${selected===i ? "border-cyan-400 bg-slate-800":"border-gray-700"}`}
>

<span className="font-semibold mr-2">
{i+1}.
</span>

{opt}

</div>
))}

</div>

{/* FEEDBACK */}

{feedback && (

<div className="mt-6 text-lg font-semibold text-yellow-300">
{feedback}
</div>

)}

{/* BUTTONS */}

<div className="mt-6 flex gap-4">

<button
onClick={()=>setIndex(Math.max(index-1,0))}
className="bg-gray-700 px-4 py-2 rounded"
>
Previous
</button>

<button
onClick={()=>setIndex(Math.min(index+1,questions.length-1))}
className="bg-cyan-500 text-black px-4 py-2 rounded"
>
Next
</button>

<button
onClick={speakQuestion}
className="bg-purple-500 px-4 py-2 rounded"
>
Audio
</button>

<button
onClick={convertBraille}
className="bg-green-500 px-4 py-2 rounded"
>
Braille
</button>

</div>

{/* BRAILLE */}

{braille && (

<div className="mt-8 p-4 bg-black rounded">

<p className="text-gray-400 mb-2">
Braille Output
</p>

<p className="text-white text-2xl tracking-widest">
{braille}
</p>

</div>

)}

</div>

);

};

export default QuizCard;

