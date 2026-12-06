/**
 * @fileoverview Manages the visual functionality for the result section of simplex.
 * It takes the expression and constraints created by the user and calculates the solution
 * through a simplex algorithm model. The expression, constraints, and solution are then
 * displayed in the corresponding HTML file. This code also handles cases where no expression
 * or constraints were created by the user and displays the solution of a set default max
 * expression and set default constraints.
 * @name result.js
 * @author Sevilla Smith
 * @created 2026-10-02
 * @updated 2026-12-04
 */

import { simplex } from './simplex.js';

/**
 * Upon the HTML loading, this function is called. It finds the user's main expression
 * and their constraints and calculates the solution in the simplex algorithm. It then
 * creates the strings for the main expression, constraints, and solution and displays
 * it to the HTML file for the user to read.
 * 
 * @returns {undefined}
 */
function initializePage() {
    // Calculate the simplex solution
    var result = calculateSimplex()
    // Get the innerHTML expressions
    var expressions = getExpressions(result)

    // Get the HTML boxes for the main expression, contraints, and result
    var mainExprHTML = document.getElementById('expression')
    var constraintsHTML = document.getElementById('constraints')
    var resultHTML = document.getElementById('result')

    // Fill out the HTML boxes with the corresponding string expressions
    mainExprHTML.innerHTML = expressions.main
    for (let row of expressions.constraints) {
        constraintsHTML.innerHTML += row
    }
    resultHTML.innerHTML = expressions.result
}
window.initializePage = initializePage

/**
 * Upon calculating the result of the simplex algorithm, it takes in said result
 * as well as finds the user's main expression and contraints in session storage.
 * It creates the string representation of all the expressions, stores it in an
 * object and returns it. It also creates the string representations of the
 * default max expression and constraints in the case where the user has not input
 * anything previously.
 * @param {Object} result
 * @returns {Object}
 */
function getExpressions(result) {
    var expressions = {
        "main": null,
        "constraints": [],
        "result": null
    }

    // Get the expression we are maximizing/minimizing
    // Check if it was saved to local storage, if not set it to default expression
    var mainExpression = window.sessionStorage.getItem('expression')
    if (mainExpression == null) {
        mainExpression = `MAXIMIZE Z = x<sub>1</sub> + x<sub>1</sub> + x<sub>3</sub>`
        window.sessionStorage.setItem("expression", mainExpression)
    }
    expressions.main = mainExpression

    // Get the number of variables and the number of constraints
    var mainValues = getVarAndConValues()
    var numOfVariables = mainValues[0]
    var numOfConstraints = mainValues[1]

    // Get the constraint expressions
    // Check if they are saved to local storage, if not set them to the default expressions
    for (var rowIdx = 1; rowIdx <= numOfConstraints; rowIdx++) {
        var row = window.sessionStorage.getItem(`row${rowIdx}`)
        if (row == null) {
            row = createEmptyConstraint(numOfVariables, rowIdx)
            window.sessionStorage.setItem(`row${i}`, row)
        }
        expressions.constraints.push(row)
    }

    // Decide how the result will be displayed to the website
    var outcome = result.status
    var resultString = '';
    // Choose which result should be displayed depending on what simplex calculated
    switch (outcome) {
        case 'optimal':
            var variables = result.values.map(String)
            resultString += `Z = ${result.p} is the best objective value<br>given that<br>`
            for (var i = 0; i < variables.length; i++) {
                resultString += `X<sub>${i+1}</sub> = ${variables[i]}<br>`
            }
            break;
        case 'infeasible':
            resultString = 'No point satisfies all the constraints'
            break;
        case 'unbounded':
            resultString = 'Z can be increased forever'
            break;
        default:
            resultString = 'Trouble calculating the result. Please try again'
    }
    expressions.result = resultString
    return expressions
}

/**
 * Takes in the number of variables in the main expression and the index
 * of that this constraint will be assigned to. It creates an empty constraint
 * where all the coefficients are 1 and the number of variables is determined by
 * its parameter. The inequality is set to less-than and the RHS is set to 1.
 * It specifically creates the string HTML representation of the default constraint.
 * @param {Number} numOfVariables 
 * @param {Number} currentRowIdx 
 * @returns {String}
 */
function createEmptyConstraint(numOfVariables, currentRowIdx) {
    var row = ``
    // Add variables to string
    for (let i = 1; i < numOfVariables; i++) {
        row += `x<sub>${i}</sub> + `
    }
    // Add the last variable with a '+'
    row += `x<sub>${numOfVariables}</sub>`
    // Add the inequality
    row += ` &le; `
    // Add the RHS to the string
    row += '1'
    row += '<br>'
    return row
}

/**
 * Finds the number of variables and the number of constraints in session storage.
 * If one doesn't exist, it is set to its default value and then saved to session storage.
 * The two numbers are stored into an array and the array is returned. The default number of
 * variables is 3 and the default number of constraints is 2
 * 
 * @returns {Array}
 */
function getVarAndConValues() {
    var numOfVariables = window.sessionStorage.getItem('num-of-variables')
    var numOfConstraints = window.sessionStorage.getItem('num-of-constraints')
    if (numOfVariables == null) {
        numOfVariables = 3
        window.sessionStorage.setItem('num-of-variables', numOfVariables)
    }
    if (numOfConstraints == null) {
        numOfConstraints = 2
        window.sessionStorage.setItem('num-of-constraints', numOfConstraints)
    }
    return [Number(numOfVariables), Number(numOfConstraints)]
}

/**
 * Finds the input values of the main expression and each of the constraints that the user
 * input. It then inputs all the values into the simplex model which returns and object with
 * the stored result of either optimal, infeasible, and unbounded with the corresponding values
 * where applicable. In the case where the user has no input stored in session storage, default
 * values are created instead.
 * 
 * @returns {Object}
 */
function calculateSimplex() {

    // Store the inputs for the simplex model
    var mainExpression = []
    var constraints = []

    // Get the number of variables and the number of constraints
    var mainValues = getVarAndConValues()
    var numOfVariables = mainValues[0]
    var numOfConstraints = mainValues[1]

    // Store the max expression values into mainExpression
    for (var i = 1; i <= numOfVariables; i++) {
        var strX = window.sessionStorage.getItem(`x${i}`)
        var x = strX == null ? 1: Number(strX)
        window.sessionStorage.setItem(`x${i}`, x)
        mainExpression.push(x)
    }

    // Store all the contraint values in constraints
    for (var i = 1; i <= numOfConstraints; i++) {
        var row = []
        var inequality = window.sessionStorage.getItem(`inequality${i}`)
        if (inequality == null) {
            inequality = 'less-equal'
            window.sessionStorage.setItem(`inequality${i}`, inequality)
        }
        var isGreaterEqual = inequality == 'greater-equal' ? true: false
        
        for (var j = 1; j <= numOfVariables; j++) {
            var strC = window.sessionStorage.getItem(`r${i}x${j}`)
            var c = strC == null ? 1: Number(strC)
            window.sessionStorage.setItem(`r${i}x${j}`, c)
            if (isGreaterEqual) {
                row.push(c * -1)
            } else {
                row.push(c)
            }
        }

        // Store the RHS
        var strRHS = window.sessionStorage.getItem(`RHS${i}`)
        var RHS = strRHS == null ? 1: Number(strRHS)
        window.sessionStorage.setItem(`RHS${i}`, RHS)
        
        if (isGreaterEqual) {
            row.push(RHS * -1)
        } else {
            row.push(RHS)
        }
        constraints.push(row)
    }
    const result = simplex(mainExpression, constraints)
    return result
}