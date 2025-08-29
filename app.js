//Calculator App from FrontendMentor.io//

const num = document.querySelectorAll(".num")

const displayScreen = document.querySelector(".display-screen")

num.forEach(num =>num.addEventListener("click",() => {

    

let clickedNumber = num.textContent



   if(displayScreen.textContent === "0") {

   displayScreen.textContent = clickedNumber

   } else {
    displayScreen.textContent += clickedNumber
   }




}))

//Reset Btn side//

const resetBtn = document.querySelector("#resetBtn")

let reset =0


resetBtn.addEventListener("click",() => {

displayScreen.textContent = reset

})


//Delete Btn side//



const deleteBtn = document.querySelector("#deleteBtn")

deleteBtn.addEventListener("click",() => {

displayScreen.textContent = displayScreen.textContent.slice(0,-1)

  if(displayScreen.textContent === "") {
    displayScreen.textContent = reset
  }


})

const addValue = document.querySelector("#add")
const minusValue = document.querySelector("#minus")
const divideValue = document.querySelector("#divide")
const multiplyValue = document.querySelector("#multiply")
const equalsTo = document.querySelector("#equalsTo")
const decimalValue = document.querySelector("#decimal")

// Adding
addValue.addEventListener("click", function () {
  displayScreen.textContent += "+"
})

// Subtracting
minusValue.addEventListener("click", function () {
  displayScreen.textContent += "-"
})

// Multiplying
multiplyValue.addEventListener("click", function () {
  displayScreen.textContent += "*" 
})

// Dividing
divideValue.addEventListener("click", function () {
  displayScreen.textContent += "/"
})

decimalValue.addEventListener("click",() => {

  displayScreen.textContent += "."

})

// Equals (calculate result)
equalsTo.addEventListener("click", () => {
  let expression = displayScreen.textContent

  
  expression = expression.replace(/X/g, "*")

  try {
    const result = eval(expression) // calculate
    displayScreen.textContent = result // show result
  } catch (error) {
    displayScreen.textContent = "Error" // if invalid input
  }
})



document.getElementById("theme1").addEventListener("click", () => {
  document.documentElement.className = "theme-1"
})
document.getElementById("theme2").addEventListener("click", () => {
  document.documentElement.className = "theme-2"
})
document.getElementById("theme3").addEventListener("click", () => {
  document.documentElement.className = "theme-3"
})