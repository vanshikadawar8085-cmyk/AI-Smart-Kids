
// MAHI DAWAR - AI SMART KIDS

function speak(text) {
    if (!("speechSynthesis" in window)) {
        alert(text);
        return;
    }

    speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(text);
    message.lang = "hi-IN";
    message.rate = 0.9;
    message.pitch = 1.1;

    speechSynthesis.speak(message);
}

// Mahi teacher introduction
function showMessage() {
    speak("नमस्ते बच्चों! मैं माही डावर हूँ। चलिए आज कुछ नया सीखते हैं!");
}

// Learning subjects
function show(text) {
    document.getElementById("lesson").innerText =
        text + " की कक्षा जल्द शुरू होगी!";
    speak("चलिए बच्चों, आज हम " + text + " सीखेंगे।");
}

// Color game
function color(text) {
    document.getElementById("result").innerText = text;
    speak(text);
}

// Ask Mahi a question
function ask() {
    const input = document.getElementById("question");
    const answer = document.getElementById("answer");
    const question = input.value.trim();

    if (!question) {
        speak("बच्चों, पहले अपना सवाल लिखिए।");
        return;
    }

    answer.innerText =
        "बहुत अच्छा सवाल! असली AI सेवा जुड़ने पर मैं इसका जवाब दे पाऊँगी।";

    speak("बहुत अच्छा सवाल! अभी मेरी AI सेवा तैयार की जा रही है।");
}

// Listen to children's voice
function listen() {
    const Recognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Recognition) {
        speak("आपके ब्राउज़र में आवाज पहचानने की सुविधा उपलब्ध नहीं है।");
        return;
    }

    const recognition = new Recognition();
    recognition.lang = "hi-IN";
    recognition.interimResults = false;

    recognition.onstart = function() {
        document.getElementById("answer").innerText =
            "माही सुन रही है। बोलिए बच्चों!";
    };

    recognition.onresult = function(event) {
        const question = event.results[0][0].transcript;

        document.getElementById("question").value = question;

        speak("आपने पूछा " + question);
    };

    recognition.onerror = function() {
        document.getElementById("answer").innerText =
            "आवाज़ नहीं सुनाई दी। दोबारा कोशिश करें।";
    };

    recognition.start();
}
