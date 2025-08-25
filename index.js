/*
Class: CSCI390
Assignment: Habit Tracker Project
Author: Solange Correa
Date: 12-02-2024

Description:
This program is a Habit Tracker application designed to help users manage and track their daily habits. 
Users can add new habits, list all existing habits, delete habits, mark progress for habits, and view progress history. 
The program stores habit data persistently in a JSON file (`habits.json`), allowing users to resume tracking between sessions.

The program uses:
- `fs` for file handling to read and write the `habits.json` file,
- `readline` to provide a user-friendly command-line interface,
- `chalk` for colorful and visually appealing terminal output.

This project demonstrates core Node.js skills such as file handling, input processing, and implementing a simple yet functional user interface.
*/

// Import required modules
import fs from 'fs'; // File system module for handling files
import readline from 'readline'; // Module for creating a user input interface
import chalk from 'chalk'; // Module for colored output in the terminal

// Path to the JSON file that stores habits and their progress
const habitsFile = './habits.json';

// Create a Readline interface for user input/output
const rl = readline.createInterface({
  input: process.stdin, // Standard input (keyboard)
  output: process.stdout, // Standard output (terminal)
});

// Ensure the habits.json file exists
if (!fs.existsSync(habitsFile)) {
  // If the file doesn't exist, create it with an empty array
  fs.writeFileSync(habitsFile, '[]', 'utf8');
}

// Display the main menu
function showMenu() {
  console.log(chalk.yellow('\n--- Habit Tracker Menu ---'));
  console.log(chalk.blue('1.') + ' Add a new habit'); // Option to add a habit
  console.log(chalk.blue('2.') + ' List all habits'); // Option to list all habits
  console.log(chalk.blue('3.') + ' Delete a habit'); // Option to delete a habit
  console.log(chalk.blue('4.') + ' Mark progress for a habit'); // Option to mark progress
  console.log(chalk.blue('5.') + ' View progress for a habit'); // Option to view progress
  console.log(chalk.blue('6.') + ' Exit'); // Option to exit the program
  rl.question(chalk.green('\nChoose an option (1-6): '), handleMenuOption); // Get user input
}

// Handle user input for the menu
function handleMenuOption(option) {
  switch (option.trim()) {
    case '1': // Add a new habit
      addHabit();
      break;
    case '2': // List all habits
      listHabits();
      showMenu(); // Show the menu again
      break;
    case '3': // Delete a habit
      deleteHabit();
      break;
    case '4': // Mark progress for a habit
      markProgress();
      break;
    case '5': // View progress for a habit
      viewProgress();
      break;
    case '6': // Exit the program
      console.log(chalk.green('Goodbye! I hope see ya soon'));
      rl.close(); // Close the Readline interface
      break;
    default: // Handle invalid input
      console.log(chalk.red('Invalid option. Please choose a number between 1 and 6.'));
      showMenu(); // Show the menu again
  }
}

// Add a new habit
function addHabit() {
  rl.question(chalk.blue('Enter the name of the new habit: '), (habitName) => {
    const habits = JSON.parse(fs.readFileSync(habitsFile)); // Read existing habits
    habits.push({ name: habitName, progress: [] }); // Add a new habit with empty progress
    fs.writeFileSync(habitsFile, JSON.stringify(habits, null, 2)); // Save the updated data to the file
    console.log(chalk.green(`Habit "${habitName}" added successfully!`));
    showMenu(); // Show the menu again
  });
}

// List all habits
function listHabits() {
  const habits = JSON.parse(fs.readFileSync(habitsFile)); // Read habits from file
  if (habits.length === 0) {
    console.log(chalk.red('No habits found.')); // If no habits exist, display an error
  } else {
    console.log(chalk.yellow('Your Habits:')); // Display all habits with their progress
    habits.forEach((habit, index) => {
      console.log(chalk.cyan(`${index + 1}. ${habit.name} (Progress: ${habit.progress.length} entries)`));
    });
  }
}

// Delete a habit
function deleteHabit() {
  // Read the current habits from the file and parse it into a JavaScript array
  const habits = JSON.parse(fs.readFileSync(habitsFile)); 

  // Check if the habits list is empty
  if (!habits.length) {
    // Notify the user that there are no habits to delete
    console.log(chalk.red('No habits to delete.'));
    // Show the menu again and stop further execution of this function
    return showMenu();
  }

  // Display the list of habits to the user
  listHabits();

  // Prompt the user to enter the number of the habit they want to delete
  rl.question(chalk.blue('Enter the number of the habit to delete: '), (input) => {
    // Convert the user input (1-based index) to a 0-based index
    const habitIndex = Number(input) - 1;

    // Check if the input is valid: it must be a number within the range of the array
    if (habitIndex < 0 || habitIndex >= habits.length || isNaN(habitIndex)) {
      // Notify the user if their input is invalid
      console.log(chalk.red('Invalid choice. Please try again.'));
    } else {
      // Remove the selected habit from the array
      const removedHabit = habits.splice(habitIndex, 1);

      // Write the updated habits array back to the JSON file
      fs.writeFileSync(habitsFile, JSON.stringify(habits, null, 2));

      // Notify the user that the habit was successfully deleted
      console.log(chalk.green(`Habit "${removedHabit[0].name}" deleted.`));
    }

    // Show the menu again, regardless of whether the input was valid or invalid
    showMenu();
  });
}

// Mark progress for a habit
function markProgress() {
  const habits = JSON.parse(fs.readFileSync(habitsFile)); // Read habits from file
  if (habits.length === 0) {
    console.log(chalk.red('No habits found.'));
    showMenu();
    return;
  }
  listHabits(); // Display the list of habits
  rl.question(chalk.blue('Choose a habit by number to mark progress: '), (input) => {
    const habitIndex = parseInt(input.trim(), 10) - 1; // Convert to zero-based index
    if (isNaN(habitIndex) || habitIndex < 0 || habitIndex >= habits.length) {
      console.log(chalk.red('Invalid choice. Please enter a valid habit number.'));
      showMenu();
      return;
    }
    const timestamp = new Date().toISOString(); // Get the current timestamp
    habits[habitIndex].progress.push(timestamp); // Add the timestamp to the habit's progress
    fs.writeFileSync(habitsFile, JSON.stringify(habits, null, 2)); // Save the updated data to the file
    console.log(chalk.green(`Progress marked for "${habits[habitIndex].name}" at ${timestamp}.`));
    showMenu(); // Show the menu again
  });
}

// View progress for a habit
function viewProgress() {
  const habits = JSON.parse(fs.readFileSync(habitsFile)); // Read habits from file
  if (habits.length === 0) {
    console.log(chalk.red('No habits found.'));
    showMenu();
    return;
  }
  listHabits(); // Display the list of habits
  rl.question(chalk.blue('Choose a habit by number to view progress: '), (input) => {
    const habitIndex = parseInt(input.trim(), 10) - 1; // Convert to zero-based index
    if (isNaN(habitIndex) || habitIndex < 0 || habitIndex >= habits.length) {
      console.log(chalk.red('Invalid choice. Please enter a valid habit number.'));
      showMenu();
      return;
    }
    console.log(chalk.yellow(`Progress for "${habits[habitIndex].name}":`));
    habits[habitIndex].progress.forEach((entry, index) => {
      console.log(chalk.cyan(`${index + 1}. ${entry}`)); // Display each progress entry
    });
    showMenu(); // Show the menu again
  });
}

// Start the program
showMenu();
