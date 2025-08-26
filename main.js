const enterBtn = document.querySelector(".arrow");
const inputBox = document.querySelector(".input");
const main = document.querySelector(".main");


 async function askAI() {
      const userText = inputBox.value;

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer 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", // <-- apna OpenRouter API key daalo
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo", // koi bhi model use kar sakte ho
          messages: [{ role: "user", content: userText }]
        })
      });

      const data = await response.json();
    //   console.log(data);

      if (data.choices && data.choices[0].message) {
        console.log(data.choices[0].message.content);
        const inputDiv = document.createElement("div");
        inputDiv.className = "input";

        const inputPara = document.createElement("p");
        inputPara.innerHTML = userText;

        inputDiv.appendChild(inputPara);

        main.append(inputDiv);

        const outputDiv = document.createElement("div");
        outputDiv.className = "output";

        const outputPara = document.createElement("p");
        outputPara.innerHTML = data.choices[0].message.content;

        outputDiv.appendChild(outputPara);

        main.append(outputDiv);

      } else {
        console.log("⚠️ Error: " + JSON.stringify(data));
      }
    }

/*
function run() {
    const inputDiv = document.createElement("div");
    inputDiv.className = "input";

    const inputPara = document.createElement("p");
    inputPara.innerHTML = inputBox.value;

    inputDiv.appendChild(inputPara);

    main.append(inputDiv);

    const outputDiv = document.createElement("div");
    outputDiv.className = "output";

    const outputPara = document.createElement("p");
    outputPara.innerHTML = "Main abhi ban raha hoon main ek demo chat bot hoon Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae numquam fugiat molestiae voluptatibus incidunt ullam iste ex adipisci doloribus rerum? lorem450lorem";

    outputDiv.appendChild(outputPara);

    main.append(outputDiv);
    console.log("succesfull");

}*/

enterBtn.addEventListener("click", () =>{
    if(!inputBox.value){
        alert("please enter your prompt first.");
        return;
    }
    askAI();
    inputBox.value = "";
});