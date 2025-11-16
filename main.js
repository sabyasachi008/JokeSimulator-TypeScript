const text = document.getElementById("textToConvert");      //for storing the input txt

const speechBtn = document.getElementById("speakbtn")       //for speaking the inputtxt

const convertBtn = document.getElementById('convertBtn');       //for speaking the joke recived out from the api

const resultDiv = document.getElementById('result');        //displaying the joke in the screen


//function to fetch joke from the joke api 
async function fetchJoke() {
    const joke = await fetch(`https://official-joke-api.appspot.com/random_joke`)
    const data = await joke.json();
    // console.log(data.setup);         //debugging
    // console.log(data.punchline);     //debugging

    const finalJoke = `${data.setup}. ${data.punchline}`;       //concat both the sentence in a single variable and pass it to the convertBtn function inorder to speak the joke out 
    resultDiv.innerHTML = `
    
        <div class="container-3">
            <div class="mt-4 p-3 text-center">
            <p >${data.setup}</p>
            <p>${data.punchline}</p>
            </div>
        </div>
    `;

    console.log(finalJoke)         //Debugging 
    return finalJoke;
}


//onclick -> speak button will inputed txt
speechBtn.addEventListener('click', function () {
    const speechSynth = window.speechSynthesis;

    const say = text.value;

    if (!speechSynth.speaking && !speechSynth.pending) {
        const utter = new SpeechSynthesisUtterance(say);
        speechSynth.speak(utter);
    }
})




//onclick -> generate joke button will fetch joke and speak the joke out 
convertBtn.addEventListener('click', async function () {         //since we are calling an async function value so we have to declare a async function only.
    const speechSynth = window.speechSynthesis;

    const jokedTxt = await fetchJoke();

    if (!speechSynth.speaking && !speechSynth.pending) {
        const utterThis = new SpeechSynthesisUtterance(jokedTxt);
        speechSynth.speak(utterThis);
    }
})