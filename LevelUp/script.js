document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    login();

});

// FIREBASE LOGIN FUNCTION

async function login(){

    const email =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    // PASSWORD CHECK

    if(password.length < 6){

        alert("Password must be at least 6 characters");

        return;

    }

    try{

        // CREATE ACCOUNT

        await window.createUserWithEmailAndPassword(
            window.auth,
            email,
            password
        );

        alert("Account Created Successfully");

    }

    catch(error){

        try{

            // LOGIN EXISTING ACCOUNT

            await window.signInWithEmailAndPassword(
                window.auth,
                email,
                password
            );

            alert("Login Successful");

        }

        catch(err){

            alert(err.message);

            return;

        }

    }

    // OPEN LEVEL PAGE

    document.getElementById("loginPage")
    .classList.add("hidden");

    document.getElementById("levelPage")
    .classList.remove("hidden");

}

// QUIZ QUESTIONS

const questions = {

easy:[

{q:"How many days are in a week?",a:"7",b:"8",ans:"A"},
{q:"What color do you get mixing red + white?",a:"Orange",b:"Pink",ans:"B"},
{q:'Which animal says "moo"?',a:"Cow",b:"Sheep",ans:"A"},
{q:"How many fingers on both hands?",a:"8",b:"10",ans:"B"},
{q:"What is 5 × 2?",a:"10",b:"12",ans:"A"},
{q:"Which planet do we live on?",a:"Mars",b:"Earth",ans:"B"},
{q:"What do caterpillars turn into?",a:"Butterflies",b:"Dragonflies",ans:"A"},
{q:"How many sides does a triangle have?",a:"4",b:"3",ans:"B"},
{q:"What is the opposite of hot?",a:"Wet",b:"Cold",ans:"B"},
{q:"Which fruit is yellow and curved?",a:"Banana",b:"Mango",ans:"A"}

],

medium:[

{q:"What is the capital of France?",a:"London",b:"Paris",ans:"B"},
{q:"How many months in a year?",a:"12",b:"10",ans:"A"},
{q:"Which is the largest ocean?",a:"Atlantic",b:"Pacific",ans:"B"},
{q:"What gas do plants need to make food?",a:"Oxygen",b:"Carbon Dioxide",ans:"B"},
{q:"What is 9 × 7?",a:"63",b:"54",ans:"A"},
{q:"What is the study of living things called?",a:"Biology",b:"Geography",ans:"A"},
{q:"Which continent has the Sahara Desert?",a:"Asia",b:"Africa",ans:"B"},
{q:"What is the hardest natural substance?",a:"Diamond",b:"Gold",ans:"A"},
{q:"How many zeros in one thousand?",a:"4",b:"3",ans:"B"},
{q:"Boiling point of water in Celsius?",a:"100°C",b:"90°C",ans:"A"}

],

tough:[

{q:"Largest planet in our solar system?",a:"Saturn",b:"Jupiter",ans:"B"},
{q:"Who wrote Charlotte's Web?",a:"E.B. White",b:"Roald Dahl",ans:"A"},
{q:"What is 144 ÷ 12?",a:"14",b:"12",ans:"B"},
{q:"Which organ pumps blood?",a:"Lungs",b:"Heart",ans:"B"},
{q:"Chemical symbol for water?",a:"HO",b:"H₂O",ans:"B"},
{q:"How many continents on Earth?",a:"6",b:"7",ans:"B"},
{q:"What is a group of lions called?",a:"A pack",b:"A pride",ans:"B"},
{q:"Which planet is the Red Planet?",a:"Venus",b:"Mars",ans:"B"},
{q:"What is the longest river in the world?",a:"Amazon",b:"Nile",ans:"B"},
{q:"3 dozen eggs = how many eggs?",a:"36",b:"30",ans:"A"}

]

};

let currentLevel;
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft;

function startQuiz(level){

    currentLevel = level;

    currentQuestion = 0;

    score = 0;

    document.getElementById("levelPage")
    .classList.add("hidden");

    document.getElementById("quizPage")
    .classList.remove("hidden");

    loadQuestion();

}

function loadQuestion(){

    let q = questions[currentLevel][currentQuestion];

    document.getElementById("questionNumber").innerText =
    `Question ${currentQuestion + 1} / 10`;

    document.getElementById("question").innerText = q.q;

    document.getElementById("optionA").innerText = q.a;

    document.getElementById("optionB").innerText = q.b;

    if(currentLevel === "easy"){

        timeLeft = 10;

    }

    else if(currentLevel === "medium"){

        timeLeft = 5;

    }

    else{

        timeLeft = 4;

    }

    document.getElementById("timer").innerText = timeLeft;

    clearInterval(timer);

    timer = setInterval(function(){

        timeLeft--;

        document.getElementById("timer").innerText = timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            nextQuestion();

        }

    },1000);

}

function checkAnswer(selected){

    let correct =
    questions[currentLevel][currentQuestion].ans;

    if(selected === correct){

        score++;

    }

    clearInterval(timer);

    nextQuestion();

}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < 10){

        loadQuestion();

    }

    else{

        showResult();

    }

}

// SAVE SCORE + SHOW RESULT

async function showResult(){

    document.getElementById("quizPage")
    .classList.add("hidden");

    document.getElementById("resultPage")
    .classList.remove("hidden");

    document.getElementById("scoreText").innerText =
    `Your Score : ${score} / 10`;

    // SAVE DATA TO FIRESTORE

    try{

        const userEmail =
        document.getElementById("username").value;

        await window.addDoc(

            window.collection(window.db, "scores"),

            {
                email: userEmail,
                level: currentLevel,
                score: score,
                date: new Date().toLocaleString()
            }

        );

        console.log("Score Saved Successfully");

    }

    catch(error){

        console.log("Firestore Error:", error);

    }

    // RESULT MESSAGE

    if(score >= 8){

        document.getElementById("resultEmoji").innerText = "🎉";

        document.getElementById("resultText").innerText =
        "Good Job!";

    }

    else if(score >= 5){

        document.getElementById("resultEmoji").innerText = "🙂";

        document.getElementById("resultText").innerText =
        "Nice Try!";

    }

    else{

        document.getElementById("resultEmoji").innerText = "😢";

        document.getElementById("resultText").innerText =
        "Better Luck Next Time";

    }

}

function restartQuiz(){

    document.getElementById("resultPage")
    .classList.add("hidden");

    document.getElementById("levelPage")
    .classList.remove("hidden");

}