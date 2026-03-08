
import React, { useEffect, useRef, useState } from "react";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

// Braille mapping
const brailleMap = {
  a:"⠁",b:"⠃",c:"⠉",d:"⠙",e:"⠑",f:"⠋",g:"⠛",h:"⠓",i:"⠊",j:"⠚",
  k:"⠅",l:"⠇",m:"⠍",n:"⠝",o:"⠕",p:"⠏",q:"⠟",r:"⠗",s:"⠎",t:"⠞",
  u:"⠥",v:"⠧",w:"⠺",x:"⠭",y:"⠽",z:"⠵"," ":" "
};

const textToBraille = (text)=>{
  return text
    .toLowerCase()
    .split("")
    .map(c=>brailleMap[c] || "")
    .join("");
};

const VoiceRecorder = () => {

  const videoRef = useRef(null);

  const [listening,setListening] = useState(false);
  const [english,setEnglish] = useState("");
  const [tamil,setTamil] = useState("");
  const [braille,setBraille] = useState("");

  // start teacher webcam
  useEffect(()=>{
    navigator.mediaDevices.getUserMedia({video:true})
    .then(stream=>{
      if(videoRef.current){
        videoRef.current.srcObject = stream;
      }
    })
  },[]);

  // translate English → Tamil
  const translateTamil = async(text)=>{
    try{
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${text}&langpair=en|ta`
      );
      const data = await res.json();
      setTamil(data.responseData.translatedText);
    }catch{
      setTamil("Translation unavailable");
    }
  };

  const startListening = ()=>{

    if(!SpeechRecognition){
      alert("Speech recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang="en-US";
    recognition.continuous=true;
    recognition.interimResults=true;

    recognition.onstart=()=>{
      setListening(true);
    };

    recognition.onresult=(event)=>{

      let transcript="";

      for(let i=event.resultIndex;i<event.results.length;i++){
        transcript += event.results[i][0].transcript;
      }

      setEnglish(transcript);
      setBraille(textToBraille(transcript));
      translateTamil(transcript);
    };

    recognition.onend=()=>{
      setListening(false);
    };

    recognition.start();
    window.recognitionInstance = recognition;
  };

  const stopListening=()=>{
    window.recognitionInstance?.stop();
    setListening(false);
  };

  return(

  <div className="max-w-6xl mx-auto mt-10">

    <h2 className="text-3xl font-bold text-center mb-8">
      Accessible Classroom Interface
    </h2>

    <div className="grid grid-cols-2 gap-8">

      {/* Teacher Screen */}
      <div className="bg-slate-900 p-6 rounded-xl">

        <h3 className="text-xl mb-4 text-gray-300">
          Teacher Camera
        </h3>

        <video
          ref={videoRef}
          autoPlay
          className="rounded-lg w-full"
        />

        <button
          onClick={listening ? stopListening : startListening}
          className="mt-6 bg-cyan-500 px-6 py-3 rounded-lg text-black font-semibold"
        >
          {listening ? "Stop Class" : "Start Class 🎤"}
        </button>

      </div>

      {/* Student Accessibility Screen */}
      <div className="bg-slate-900 p-6 rounded-xl">

        <h3 className="text-xl mb-6 text-gray-300">
          Student Accessibility Panel
        </h3>

        <div className="mb-6">
          <p className="text-gray-400">English Text</p>
          <p className="text-white text-lg">
            {english || "Waiting for teacher speech..."}
          </p>
        </div>

        <div className="mb-6">
          <p className="text-gray-400">Tamil Translation</p>
          <p className="text-white text-lg">
            {tamil || "தமிழ் மொழிபெயர்ப்பு..."}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Braille Output</p>
          <p className="text-white text-2xl tracking-widest">
            {braille || "⠺⠁⠊⠞⠊⠝⠛..."}
          </p>
        </div>

      </div>

    </div>

  </div>
  );
};

export default VoiceRecorder;

