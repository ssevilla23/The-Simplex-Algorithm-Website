/**
 * @fileoverview Manages the input functionality for the problem section of simplex
 *  It allows the user to create an expression to maximize by choosing the number of
 *  variables and then inputing coefficients for each variables. The number of variables
 *  will be greater than 0 while coefficients can be all real numbers. The default number
 *  of variables is 3 if a maximizing expression has not been created by the user yet.
 * @name problem.js
 * @author Sevilla Smith
 * @created 2026-10-02
 * @updated 2026-12-04
 */

/**
 * Upon the HTML loading, this function is called. It sets the number
 * of variables and updates the website layout accordingly. The number of variables
 * is grabbed from session storage, but if there is no saved value, the default
 * number of variables is set to 3.
 * 
 * @returns {undefined}
 */
function initializePage() {

    // Grab number of variable fields from local storage
    let numOfVariables = window.sessionStorage.getItem("num-of-variables")
    
    // If no local storage, then set the number of variables to 3
    if (numOfVariables == null) {
        numOfVariables = 3
    }

    // Update the number of variable input field
    let numOfVarInput = document.getElementById("num-of-variables")
    numOfVarInput.value = numOfVariables

    // Update the variable fields
    updateInputFields()
}

/**
 * Main function that handles any update related to the number of variables
 * and updates the input fields to match the change. It handles all 3 cases
 * where the new number of variables is higher, lower, or the same as the previous
 * value. It updates the website to match all the new changes and save the new number
 * of variables to session storage.
 * 
 * @returns {undefined}
 */
function updateInputFields() {

    // Grab new number of variables that the user entered
    let newNumOfVariables = Number(document.getElementById("num-of-variables").value)

    // Automatically set the num of variables to 1 if the user clears the whole input box
    if (newNumOfVariables <= 0) {
        newNumOfVariables = 1
    }

    // Grab the current number of child elements in input-box / original num of variables
    let originalNumOfVariables = document.getElementById("input-box").childElementCount

    // Check if the new number is less than or greater than the old one
    if (newNumOfVariables > originalNumOfVariables) {

        // Add the number of input fields by substraing the new with old.
        addInputFields(originalNumOfVariables, newNumOfVariables)

    } else if (newNumOfVariables < originalNumOfVariables) {

        // Delete the number of input fields by subtracting old with new
        deleteInputFields(originalNumOfVariables, newNumOfVariables)
    }
    
    // Update the expression
    updateExpression()

    // Save new number to local storage
    window.sessionStorage.setItem("num-of-variables", newNumOfVariables)
}

/**
 * Takes in the original amount of variables, the desired new amount and
 * adds input fields to the website to match the desired number of variables.
 * It creates and sets a whole new div that contains the x input field.
 * The completed input div will appear as the following in the HTML file:
 * 
 * <div class="input-field-box">
 *      <label for="x1">X<sub>1</sub></label>
 *      <input type="number" id="x1" oninput="saveUpdatedField(this); updateExpression()">
 * </div>
 * 
 * @param {number} originalAmount 
 * @param {number} newAmount 
 * @returns {undefined}
 */
function addInputFields(originalAmount, newAmount) {

    // Get the input-box element
    var inputBox = document.getElementById("input-box")

    // while our amount of original variables is less than the new amount
    while (originalAmount < newAmount) {

        // 1+ field added to the input box
        // Original helps us keep track of the current x we are adding and labeling
        originalAmount += 1

        // Create and set the label element
        var label = document.createElement("label")
        label.htmlFor = `x${originalAmount}`
        label.innerHTML = `X<sub>${originalAmount}</sub>`

        // Create and fill/set the input element
        var input = document.createElement("input")
        input.type = "number"
        input.id = `x${originalAmount}`
        input.setAttribute("oninput", "saveUpdatedField(this); updateExpression()")
        
        // Check if this x has a coefficient saved
        var coefficent = window.sessionStorage.getItem(`x${originalAmount}`)

        // If so, add it to the input field
        // Helps restore the input fields if we return to this page again
        if (coefficent != null) {
            input.value = coefficent
        }

        // Create the input div and add label and input to its HTML
        var inputDiv = document.createElement("div")
        inputDiv.classList.add("input-field-box")
        inputDiv.appendChild(label)
        inputDiv.appendChild(input)

        // Add the new input field into the input box div
        inputBox.appendChild(inputDiv)
    }
}

/**
 * Called when the user updates any of the fields other
 * than the number of variable field. It takes in the inputHTMLElement
 * that was just updated, grabs its id and new value and stores
 * it into session storage.
 * 
 * @param {HTMLInputElement} updatedField 
 * @returns {undefined}
 */
function saveUpdatedField(updatedField) {
    // Save the updated field to session storage with its ID as the key
    var fieldID = updatedField.id
    var newValue = updatedField.value
    window.sessionStorage.setItem(fieldID, newValue)
}

/**
 * Takes in the original amount of variables, and a new amount
 * and removes the most recently added x fields until the desired
 * new amount of variables is reached. It also deletes any session
 * storage values the removed x fields has.
 * 
 * @param {Number} originalAmount 
 * @param {Number} newAmount
 * @returns {undefined}
 */
function deleteInputFields(originalAmount, newAmount) {

    // Get the input box
    var inputBox = document.getElementById("input-box")

    // while our original amount of variables is more than the new amount
    while (originalAmount > newAmount) {

        // Find the correct input-field to remove
        var currentInput = document.getElementById(`x${originalAmount}`)
        var inputField = currentInput.parentElement

        // Remove its value from session storage so if the box is added again,
        // it will be a blank slate when the user adds it
        window.sessionStorage.removeItem(`x${originalAmount}`)

        // Remove input-field from the input-field-box
        inputBox.removeChild(inputField)

        // -1 field to remove and remove the next x field
        // originalAmount is used to help us keep track of the current x
        originalAmount -= 1
    }
}

/**
 * Writes and saves the main expression that the user wants to solve.
 * This is called everytime a field is updated to match. The expression
 * is also saved to session storage once properly updated.
 * 
 * @returns {undefined}
 */
function updateExpression() {

    let expression = "MAXIMIZE Z = "

    // Grab the number of variables from the input field
    var currentX = document.getElementById("num-of-variables").value

    for (let i = 1; i < currentX; i++) {

        // Grab the current x input field
        let str = ""
        
        var currInput = document.getElementById(`x${i}`).value

        // Add it to the big expression either with its coefficent or not
        if (currInput == "") {
            str += `x<sub>${i}</sub> + `
        } else {
            str += `${currInput}x<sub>${i}</sub> + `
        }
        expression += str
    }
    
    // Grab the last input field and add it to the expression
    var lastInput = document.getElementById(`x${currentX}`).value
    if (lastInput == "") {
        expression += `x<sub>${currentX}</sub>`
    } else {
        expression += `${lastInput}x<sub>${currentX}</sub>`
    }

    // Add the new updated expression to the HTML element 'expression'
    var exprHTML = document.getElementById("expression")
    exprHTML.innerHTML = expression

    // Save expression to local storage for future reference
    window.sessionStorage.setItem("expression", expression)
}

/**
 * Clears and resets the page back to its default values of 3 variables
 * and 3 empty x input fields.
 * 
 * @returns {undefined}
 */
function resetThePage() {

    // Get the number of variables
    var numOfVariablesHTML = document.getElementById("num-of-variables")

    // Delete all existing input fields and their storage values
    deleteInputFields(Number(numOfVariablesHTML.value), 0)

    // Add 3 new fresh empty input fields
    addInputFields(0, 3)

    // Set the number of variables to 3 and save that to storage
    numOfVariablesHTML.value = 3
    window.sessionStorage.setItem("num-of-variables", 3) 

    // Update the expression
    updateExpression()
}

/**
 * Randomizes all input fields. It chooses a random number of variables
 * as well as random numbers for all the coefficients.
 * IMPORTANT: Not adjusted to where the random numbers will not case the
 * problem to be unsolvable. Could be implemented in the future.
 * 
 * @returns {undefined}
 */
function randomizeInput(){

    // Get the number of variable input field
    var numOfVarHTML = document.getElementById("num-of-variables")
    
    // Get a random number of variables from 1 to 5
    // Math.random gives a random float value from 0 to 1
    // Multiply that be 10 to get the first digit
    // Call the floor on the product to get the first digit by itself
    var randomVarAmount = Math.floor((Math.random() * 5)) + 1

    // Set the number of variables and input fields to the random number
    numOfVarHTML.value = randomVarAmount
    updateInputFields()

    // Fill out all the random fields with random numbers from 0 to 10
    for (i = 1; i <= numOfVarHTML.value; i++) {
        // Generate a random number that is scaled up between -10 and 10 (inclusive)
        var randomCoefficient = Math.floor((Math.random() * 11))

        // Get either a 0 or 1 bit to determine if the number should be negative or not
        const bit = Math.round(Math.random());

        // Determine if the random number should be randomly positive or negative
        var isNegative = bit == 0 ? true: false
        if (isNegative) {
            randomCoefficient = randomCoefficient * -1
        }

        // Set the input field to the random number and save it to session storage
        var inputField = document.getElementById(`x${i}`)
        inputField.value = randomCoefficient
        saveUpdatedField(inputField)
    }

    // Update the expression with the new random values
    updateExpression()
}