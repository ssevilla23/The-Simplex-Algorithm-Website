/**
 * @fileoverview Manages the input functionality for the constraints section of simplex
 *  It allows the user to create an constraint expressions for their maximized expression
 *  by choosing the number of constraints and then inputing coefficients for each variables.
 *  The number of constraints will be greater than 0 while coefficients can be all real numbers.
 *  The default number of constraints is 2 if there is not a set created by the user yet
 * @name constraints.js
 * @author Sevilla Smith
 * @created 2026-10-02
 * @updated 2026-12-04
 */

/**
 * Upon the HTML loading, this function is called. It sets the number
 * of constraints and updates the website layout accordingly. The number of constraints
 * is grabbed from session storage, but if there is no saved value, the default
 * number of variables is set to 3. The number of variables is also grabbed and used to
 * set the number of x fields and the main expression is grabbed to document what the
 * user is trying to solve. If either the number of variables or expression are not saved in
 * local storage, they are set to default values of 3 and x_1 + x_2 + x_3
 * 
 * @returns {undefined}
 */
function initializePage() {

    // Grab the number of variables the user selected from problem.html
    var numOfVariables = window.sessionStorage.getItem("num-of-variables")

    // Double check that an actual number was stored
    // Or if constraints.html was opened before problem.html, set the numOfVariables to 3
    if (numOfVariables == null) {
        numOfVariables = 3
        window.sessionStorage.setItem("num-of-variables", numOfVariables)
    }

    // Get the number of constraints saved to session storage
    // If there is not saved value, set it to 2
    var numOfConstraints = window.sessionStorage.getItem("num-of-constraints")
    if (numOfConstraints == null) {
        numOfConstraints = 2
    }

    // Get the input field that shows the number of constraints and set its value
    let numOfConstraintsInput = document.getElementById("num-of-constraints")
    numOfConstraintsInput.value = numOfConstraints

    // Get the expression we are maximizing/minimizing and add it to the page
    // Check if it was saved to local storage, if not set it to default expression
    var mainExpression = window.sessionStorage.getItem('expression')
    if (mainExpression == null) {
        mainExpression = `MAXIMIZE Z = x<sub>1</sub> + x<sub>1</sub> + x<sub>3</sub>`
        window.sessionStorage.setItem("expression", mainExpression)
    }
    var exprBox = document.getElementById('expression')
    exprBox.innerHTML = mainExpression

    // Update the number of constraint rows
    updateRows()
}

/**
 * Main function that handles any update related to the number of constraints
 * and updates the input fields/rows to match the change. It handles all 3 cases
 * where the new number of constraints is higher, lower, or the same as the previous
 * value. It updates the website to match all the new changes and save the new number
 * of constraints to session storage.
 * 
 * @returns {undefined}
 */
function updateRows() {

    // Get the number of constraints from the input field
    var newNumberOfConstraints = Number(document.getElementById("num-of-constraints").value)

    // Automatically set the number of constraints to 1 if the user clears the input box
    if (newNumberOfConstraints <= 0) {
        newNumberOfConstraints = 1
    }

    // Get the number of rows/child elements from the input-box
    let originalAmountOfConstraints = document.getElementById('input-box').childElementCount

    // If there are more constraints than rows, then add more rows
    if (newNumberOfConstraints > originalAmountOfConstraints) {

        addRows(originalAmountOfConstraints, newNumberOfConstraints)

    // If there are less constraints than rows, remove the top most rows
    } else if (newNumberOfConstraints < originalAmountOfConstraints) {

        deleteRows(originalAmountOfConstraints, newNumberOfConstraints)
    }

    // Update the constraint expressions
    updateConstraintExpressions()

    // Save the number of constraints to session storage
    window.sessionStorage.setItem("num-of-constraints", newNumberOfConstraints)
}

/**
 * Takes in the original amount of constraints, the desired new amount and
 * adds input fields/rows to the website to match the desired number of rows/constraints.
 * It creates and sets a whole new div that contains the x input fields, the inequality,
 * and the RHS value.
 * 
 * @param {number} originalAmount 
 * @param {number} newAmount 
 * @returns {undefined}
 */
function addRows(originalAmount, newAmount) {

    // Get the main input box that holds all the rows
    var inputBox = document.getElementById("input-box")

    // Get the number of variables

    // While the amount of original constraints is less than the new amount
    while (originalAmount < newAmount) {
        // 1+ row added to the input box
        // We use original amount to keep track of the current row we are adding
        originalAmount += 1

        // Create a row under the current row number
        var newRow = createRow(originalAmount)

        // Add the row box to the main input box
        inputBox.appendChild(newRow)
    }
}

/**
 * Takes in the original amount of constraints/rows, and a new amount
 * and removes the most recently added rows until the desired
 * new amount of constraints/rows is reached. It also deletes any session
 * storage values the removed constraint/row fields has.
 * 
 * @param {Number} originalAmount 
 * @param {Number} newAmount
 * @returns {undefined}
 */
function deleteRows(originalAmount, newAmount) {

    // Get the input main box
    var inputBox = document.getElementById("input-box")

    // Get the number of variables
    var numOfVariables = window.sessionStorage.getItem("num-of-variables")

    // While the original amount of constraints is more than the new amount
    while (originalAmount > newAmount) {
        
        // Find the correct row to delete
        var rowToRemove = document.getElementById(`row${originalAmount}`)

        // Remove all saved values in this row that is in session storage
        for (let i = 1; i <= numOfVariables; i++) {

            // Remove all x field saved values
            window.sessionStorage.removeItem(`r${originalAmount}x${i}`)

        }
        // Remove inequality saved value
        window.sessionStorage.removeItem(`inequality${originalAmount}`)

        // Remove RHS saved value
        window.sessionStorage.removeItem(`RHS${originalAmount}`)

        // Remove the row from the main input box
        inputBox.removeChild(rowToRemove)

        originalAmount -= 1
    }
}

/**
 * Called when the user updates any of the fields other
 * than the number of constraints field. It takes in the inputHTMLElement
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
 * Takes in a row number and creates a brand new input row at that
 * corresponding row number. It also returns it once the entire element
 * is compelete. The completed HTMLDiv element will look like this:
 * 
 * <div class="main-input-box" id="row1">
 *      <h4 class="row-title">Row 1</h4>
 *      <div class="x-variable-box">
 *          <div class="x-field-box">
 *              <label for="r1x1">X<sub>1</sub></label>
 *              <input type="number" id="r1x1" oninput="saveUpdatedField(this); updateConstraintsExpressions()">
 *          </div>
 *          <div class="x-field-box">
 *              <label for="r1x2">X<sub>2</sub></label>
 *              <input type="number" id="r1x3" oninput="saveUpdatedField(this); updateConstraintsExpressions()">
 *          </div>
 *          <div class="x-field-box">
 *              <label for="r1x3">X<sub>3</sub></label>
 *              <input type="number" id="r1x3" oninput="saveUpdatedField(this); updateConstraintsExpressions()">
 *          </div>
 *      </div>
 *      <div class="inequality-and-RHS-box">
 *          <div class="inequality-field-box">
 *              <label for="inequality1">Inequality Symbol</label>
 *              <select name="inequality1" id="inequality1" oninput="saveUpdatedField(this); updateConstraintsExpressions()">
 *                  <option value="less-equals"><=</option>
 *                  <option value="greater-equals"><</option>
 *              </select>
 *          </div>
 *          <div class="RHS-field-box">
 *              <label for="RHS1">RHS</label>
 *              <input type="number" id="RHS1" oninput="saveUpdatedField(this); updateConstraintsExpressions()">
 *          </div>
 *      </div>
 * </div>
 * 
 * @param {Number} rowNumber 
 * @returns {HTMLDivElement}
 */
function createRow(rowNumber){
    // Get the number of variables
    var numOfVariables = window.sessionStorage.getItem("num-of-variables")

    // Create the main input box
    var mainBox = document.createElement("div")
    mainBox.id = `row${rowNumber}`
    mainBox.classList.add('main-input-box')

    // Create the h4 title and add it to the box
    var rowTitle = document.createElement("h4")
    rowTitle.classList.add("row-title")
    rowTitle.innerText += `Row ${rowNumber}`
    mainBox.appendChild(rowTitle)

    // Create the x variable box
    var xVariableBox = document.createElement('div')
    xVariableBox.classList.add('x-variable-box')

    // In a for loop, create a x-field box, input, and label and add it to the x var box
    for (let i = 1; i <= numOfVariables; i++) {

        // Create a new x-field div
        var xFieldBox = document.createElement('div')
        xFieldBox.classList.add('x-field-box')

        // Create a new label for the x-field
        var label = document.createElement('label')
        label.htmlFor = `r${rowNumber}x${i}`
        label.innerHTML += `X<sub>${i}</sub>`

        // Create a new input x-field
        var input = document.createElement('input')
        input.type = "number"
        input.id = `r${rowNumber}x${i}`
        input.setAttribute('oninput', 'saveUpdatedField(this); updateConstraintExpressions()')

        // Check to see if any of the x-fields had a value stored in session storage and add it too
        var inputVal = window.sessionStorage.getItem(`r${rowNumber}x${i}`)
        if (inputVal != null) {
            input.value = Number(inputVal)
        }

        // Append the label and input to x-field-box
        xFieldBox.appendChild(label)
        xFieldBox.appendChild(input)

        // Add the finishes x-variable box to the main input box
        xVariableBox.appendChild(xFieldBox)
    }

    // Append completed x variable box to the main box
    mainBox.appendChild(xVariableBox)

    // Make an inequality and RHS box
    var inequalityAndRHSBox = document.createElement('div')
    inequalityAndRHSBox.classList.add('inequality-and-RHS-box')

    // Create the inequality fields box
    var inequalityBox = document.createElement('div')
    inequalityBox.classList.add("inequality-field-box")

    // Create label and selection input for inequality fields box
    var ineLabel = document.createElement("label")
    ineLabel.htmlFor = `inequality${rowNumber}`
    ineLabel.innerText = 'Inequality Symbol'

    // Create the selected inequality HTML element
    var ineSelect = document.createElement('select')
    ineSelect.name = `inequality${rowNumber}`
    ineSelect.id = `inequality${rowNumber}`
    ineSelect.setAttribute('oninput', 'saveUpdatedField(this); updateConstraintExpressions()')
    ineSelect.add(new Option('<=','less-equal'))
    ineSelect.add(new Option('>=','greater-equal'))

    // Check if the inequality field box has a value stored in session storage and set its value
    var selectValue = window.sessionStorage.getItem(`inequality${rowNumber}`)
    if (selectValue != null) {
        ineSelect.value = selectValue;
    }

    // Add label and select elements to the inequality box
    inequalityBox.appendChild(ineLabel)
    inequalityBox.appendChild(ineSelect)

    // Add inequality fields box to the inequality and RHS box
    inequalityAndRHSBox.appendChild(inequalityBox)

    // Create the RHS label
    var rhsLabel = document.createElement('label')
    rhsLabel.htmlFor = `RHS${rowNumber}`
    rhsLabel.innerText = "RHS"

    // Create the RHS Input field
    var rhsInput = document.createElement('input')
    rhsInput.type = "number"
    rhsInput.id = `RHS${rowNumber}`
    rhsInput.setAttribute('oninput', 'saveUpdatedField(this); updateConstraintExpressions()')

    // Check if the RHS field box has a value stored in session storage
    var rhsValue = window.sessionStorage.getItem(`RHS${rowNumber}`)
    if (rhsValue != null) {
        rhsInput.value = rhsValue
    }

    // Create the RHS fields box, add its label and input, and add it to the inequality and RHS box
    var rhsFieldBox = document.createElement('div')
    rhsFieldBox.classList.add('RHS-field-box')
    rhsFieldBox.appendChild(rhsLabel)
    rhsFieldBox.appendChild(rhsInput)
    inequalityAndRHSBox.appendChild(rhsFieldBox)

    // Add the inequality and RHS box into the main input box
    mainBox.appendChild(inequalityAndRHSBox)

    // return the newly made input div at the given rowNumber
    return mainBox
}

/**
 * Writes and saves the all the constraint expressions.
 * This is called everytime a field is updated to match. The expressions
 * is also saved to session storage once properly updated.
 * 
 * @returns {undefined}
 */
function updateConstraintExpressions() {

    // Get the number of variables saved in session storage
    var numOfVariables = window.sessionStorage.getItem('num-of-variables')

    // Get the number of constraints from the input field
    var numOfConstraints = Number(document.getElementById('num-of-constraints').value)

    // Get the constraints expression box
    var constraintExpressions = document.getElementById('constraint-expressions')
    constraintExpressions.innerHTML = ""
    
    // Loop through the number of constraints
    for (let i = 1; i <= numOfConstraints; i++) {
        
        // Make an empty string to hold 1 constraint expression
        let constraintsStr = ""

        // Loop through each x field and add it to the string
        for (let j = 1; j < numOfVariables; j++) {
            var xVal = document.getElementById(`r${i}x${j}`).value
            if (xVal != "") {
                constraintsStr += `${Number(xVal)}x<sub>${j}</sub> + `
            } else {
                constraintsStr += `x<sub>${j}</sub> + `
            }
        }

        // Get the last x variable in the expression and add it
        var lastInput = document.getElementById(`r${i}x${numOfVariables}`).value
        if (lastInput != "") {
            constraintsStr += `${Number(lastInput)}x<sub>${numOfVariables}</sub>`
        } else {
            constraintsStr += `x<sub>${numOfVariables}</sub>`
        }

        // Add the inequality to the string
        var inequality = document.getElementById(`inequality${i}`).value
        switch (inequality) {
            case 'less-equal':
                inequality = '&le;'
                break;
            case 'greater-equal':
                inequality = '&ge;'
                break;
            default:
                inequality = '&le;'
        }
        constraintsStr += ` ${inequality} `

        // Add the RHS to the string
        var rhs = document.getElementById(`RHS${i}`).value
        if (rhs == "") {
            constraintsStr += '1'
        } else {
            constraintsStr += `${rhs}`
        }

        // Add break to the str
        constraintsStr += '<br>'

        // Add to the h3 tag to the constraints box
        constraintExpressions.innerHTML += constraintsStr

        // Save the constraint to session storage
        window.sessionStorage.setItem(`row${i}`, constraintsStr)
    }
}

/**
 * Clears and resets the page back to its default values of 2 constraints
 * and N number of x fields to fill out depending on how many variables are
 * in the problem.
 * 
 * @returns {undefined}
 */
function resetConstraintsPage() {

    // Get the number of constraints from the input box
    var numOfConstraints = document.getElementById('num-of-constraints')

    // Call delete rows to remove all rows and any data saved in session storage
    deleteRows(Number(numOfConstraints.value), 0)

    // Call add rows to add two empty rows
    addRows(0, 2)

    // Set the number of constraints to 2 and save it to storage
    numOfConstraints.value = 2
    window.sessionStorage.setItem('num-of-constraints', 2)

    // Update the expression
    updateConstraintExpressions()
}

/**
 * Randomizes all input fields. It chooses a random number of constraints
 * as well as random numbers for all the coefficients. It chooses a random
 * inequality and a random RHS value.
 * IMPORTANT: Not adjusted to where the random numbers will not case the
 * problem to be unsolvable. Could be implemented in the future.
 * 
 * @returns {undefined}
 */
function randomizeInput() {
    // Get the number of constraints and the number of variables
    var numOfConstraints = document.getElementById('num-of-constraints')
    var numOfVariables = window.sessionStorage.getItem("num-of-variables")

    // Get a random number from 1 to 3
    var randomNumOfConstraints = Math.floor((Math.random() * 3)) + 1

    // Set the number of constraints to the random number and update the fields
    numOfConstraints.value = randomNumOfConstraints
    window.sessionStorage.setItem('num-of-constraints', randomNumOfConstraints)
    updateRows()
    
    // Fill out all the random fields with random numbers from 0 to 10
    for (let i = 1; i <= numOfConstraints.value; i++) {
        // Loop through the variable input fields
        for (let j = 1; j <= numOfVariables; j++) {
            // Fill the input field with a random generated number
            var randomNumber = Math.floor(Math.random() * 11)

            // Get either a 0 or 1 bit to determine if the number should be negative or not
            const bit = Math.round(Math.random());

            // Determine if the random number should be randomly positive or negative
            var isNegative = bit == 0 ? true: false
            if (isNegative) {
                randomNumber = randomNumber * -1
            }

            var xField = document.getElementById(`r${i}x${j}`)
            xField.value = randomNumber

            // Save the field to session storage
            window.sessionStorage.setItem(`r${i}x${j}`, randomNumber)
        }

        // Fill out a random inequality and save it to session storage
        // Use numbers to decide which of the 3 inequalities is chosen
        var randomInequality = Math.floor(Math.random() * 2) + 1
        var select = document.getElementById(`inequality${i}`)
        switch (randomInequality) {
            case 1:
                randomInequality = 'less-equal'
                break;
            case 2:
                randomInequality = 'greater-equal'
                break;
            default:
                randomInequality = 'less-equal'
        }
        select.value = randomInequality
        window.sessionStorage.setItem(`inequality${i}`, randomInequality)

        // Fill out a random RHS value and save it to session storage from 0 to 30
        var randomRHS= Math.floor(Math.random() * 31)
        
        // Get either a 0 or 1 bit to determine if the number should be negative or not
        const bit = Math.round(Math.random());

        // Determine if the random number should be randomly positive or negative
        var isNegative = bit == 0 ? true: false
        if (isNegative) {
            randomRHS = randomRHS * -1
        }
        var rhs = document.getElementById(`RHS${i}`)
        rhs.value = randomRHS
        window.sessionStorage.setItem(`RHS${i}`, randomRHS)
    }
    // Update the expression
    updateConstraintExpressions()
}