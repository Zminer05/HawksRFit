/**
 * --------------------------------------------
 * Project: Project Team 3
 * Author: Caleb Wesley Joines
 * Date: February 22, 2026
 *
 * File: Exercise.js
 * Description:
 * Data class representing exercises in the domain model.
 * Establishes association with Equipment.
 * Includes sample data for testing and development.
 * --------------------------------------------
 */

import { equipmentList } from "./Equipment.js";

class Exercise {
    constructor(exerciseName, associatedEquipment, weight, reps, sets, muscleGroup) {
        this.exerciseName = exerciseName;
        this.associatedEquipment = associatedEquipment;
        this.weight = weight;
        this.reps = reps;
        this.sets = sets;
        this.muscleGroup = muscleGroup;
    }
}

// Sample Data
const exerciseList = [
    new Exercise("Bench Press", equipmentList[2], 135, 10, 3, "Chest"),
    new Exercise("Dumbbell Curl", equipmentList[1], 25, 12, 4, "Biceps"),
    new Exercise("Treadmill Run", equipmentList[0], 0, 1, 1, "Cardio")
];

export { Exercise, exerciseList };