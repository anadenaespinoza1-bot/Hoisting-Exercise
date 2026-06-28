/* Task 1: Declare a Destination Variable */
let destination = "Ancient Egypt";
console.log(destination);

/* Task 2: Change the Destination */
destination = "Medieval Europe";
console.log(destination);

/* Task 3: Declare a Constant Travel Date */
const travelDate = "2024-03-15";

// travelDate = "2025-01-01"; // This would cause an error because const variables cannot be reassigned.

/*
 * Observations:
 * const variables cannot be changed after they are declared.
 */

/* Task 4: Experiment with Variable Hoisting */
console.log(timeMachineModel);

var timeMachineModel = "T-800";

/*
 * Observations:
 * Because of hoisting, the variable exists before declaration,
 * but its value is undefined until the assignment happens.
 */