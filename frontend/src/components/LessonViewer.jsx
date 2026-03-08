
import React, { useEffect, useState } from "react";

/* BRAILLE MAP */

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

/* LESSON CONTENT */

const lessonContent = [

"Photosynthesis is the biological process by which green plants, algae, and some bacteria convert sunlight into chemical energy. During this process plants use sunlight, carbon dioxide from the air, and water from the soil to produce glucose which acts as food for the plant.",

"In addition to producing food for plants themselves, photosynthesis also supports the entire ecosystem. Animals and humans depend on oxygen produced by plants for respiration and survival.",

"Amazon Web Services commonly known as AWS is one of the most popular cloud computing platforms in the world. It provides computing resources such as virtual machines, storage systems, networking, and artificial intelligence services over the internet.",

"AWS offers many services including Amazon EC2 for virtual servers, Amazon S3 for scalable storage, AWS Lambda for serverless computing, and Amazon RDS for managing databases.",

"Students can learn AWS by building projects such as hosting websites, deploying web applications, storing data in the cloud, and experimenting with artificial intelligence tools.",

"The Cloud101 course introduces beginners to the basic concepts of cloud computing including virtualization, cloud infrastructure, and how modern applications are deployed on cloud platforms.",

"The Generative AI course introduces students to modern artificial intelligence models that can generate text, images, and code. Students also learn about prompt engineering and large language models."

];

const LessonViewer = () => {

const [brailleIndex,setBrailleIndex] = useState(null);
const [brailleText,setBrailleText] = useState("");

/* SPEECH FUNCTION */

const speakLesson = ()=>{

const text = lessonContent.join(" ");

const utterance = new SpeechSynthesisUtterance(text);

utterance.lang = "en-US";

/* slower speed for accessibility */
utterance.rate = 0.75;

window.speechSynthesis.cancel();
window.speechSynthesis.speak(utterance);

};

/* BRAILLE CONVERSION */

const convertBraille = (index)=>{

if(index >= lessonContent.length) return;
if(index < 0) return;

setBrailleIndex(index);
setBrailleText(textToBraille(lessonContent[index]));

};

/* KEYBOARD CONTROLS */

const handleKey = (e)=>{

/* START AUDIO */

if(e.key==="ArrowDown"){
speakLesson();
}

/* BRAILLE */

if(e.key==="ArrowUp"){
convertBraille(0);
}

if(e.key==="ArrowRight"){
convertBraille(brailleIndex===null ? 0 : brailleIndex+1);
}

if(e.key==="ArrowLeft"){
convertBraille(brailleIndex===null ? 0 : brailleIndex-1);
}

/* PAUSE / RESUME */

if(e.code==="Space"){

if(window.speechSynthesis.paused){
window.speechSynthesis.resume();
}else{
window.speechSynthesis.pause();
}

}

/* STOP */

if(e.key==="Enter"){
window.speechSynthesis.cancel();
}

};

useEffect(()=>{

window.addEventListener("keydown",handleKey);

return ()=>{
window.removeEventListener("keydown",handleKey);
};

},[brailleIndex]);

/* UI */

return(

<div className="max-w-4xl mx-auto mt-10 bg-slate-900 p-8 rounded-xl">

<h2 className="text-3xl font-bold mb-6">
Lesson Module
</h2>

<p className="text-gray-400 mb-6">
↓ Audio | ↑ Braille | → Next Paragraph | ← Previous Paragraph | Space Pause/Resume | Enter Stop
</p>

<div className="space-y-6 text-lg">

{lessonContent.map((para,i)=>(
<p key={i} className="text-white">
{para}
</p>
))}

</div>

{brailleText && (

<div className="mt-10 p-6 bg-black rounded">

<h3 className="text-gray-400 mb-2">
Braille Output (Paragraph {brailleIndex+1})
</h3>

<p className="text-white text-2xl tracking-widest">
{brailleText}
</p>

</div>

)}

</div>

);

};

export default LessonViewer;

