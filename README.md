# Habit Tracker - SolCorrea1996

## Description
The Habit Tracker is a command-line application designed to help users manage and track their daily habits. Users can perform various actions such as adding new habits, listing all existing habits,
deleting habits, marking progress for habits, and viewing progress history.

The program is built using Node.js and provides a simple and interactive menu interface. Habit data is stored persistently in a JSON file (`habits.json`), allowing users to continue tracking their
habits between sessions.

## Features
- **Add a new habit**: Create a new habit to track.
- **List all habits**: Display all tracked habits and their progress counts.
- **Delete a habit**: Remove a habit from the tracker.
- **Mark progress for a habit**: Log a timestamp to track progress for a specific habit.
- **View progress for a habit**: Display the progress history (timestamps) for a specific habit.

## Instalation
- You need to instal 'chalk'
### Steps:
Initialize: npm init -y (This command will create a package.json file with the default settings)
Install 'chalk': npm install chalk (Use a npm to install chalk as a dependency.)
After the last step we nee to Verify if we won't have any problem with the code so:
we have to get into 'package.json' by command: nano package.json
Need to show like this example:
"dependencies": {
  "chalk": "^5.3.0"
}

If the issues keeping, you have to add: "type": module, (into package.json)
Like this example:
{
  "name": "habit_tracker",
  "version": "1.0.0",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "chalk": "^5.3.0"
  }
}
We could say if your plan to use ES Modules syntax(eg. import chalk from 'chalk') we are using this command because ww would like colors to our terminal output, making it visually appealing and
easier to read.

## Run the program
You have to run the program using: node index.js
If would you like to see list Habits you can get into that file habits by: node habits.json

## Examples

--When our list Habits is empty:

![EMPTY ARRAY](NotFound.png)



-- When Add Habits into the list Habits

![ADD INTO ARRAY](AddHabits.png)



![ADD INTO ARRAY](AddHabits1.png)



-- When Delete Habits

![DELETE HABIT](DeleteHabit.png)




--Progress Habit

![PROGRESS HABIT](ProgressHabit.png)



![PROGRESS HABIT](ProgressHabit1.png)



![PROGRESS HABIT](ProgressHabit2.png)




--Show Progress Habit

![SHOW PROGRESS HABIT](ShowProgress.png)



-- Close Menu&Program

![Close HABIT](CloseHabits.png)




SOLANGE CORREA - correaholguins2@winthrop.edu

