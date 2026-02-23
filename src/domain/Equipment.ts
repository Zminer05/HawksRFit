/**
 * --------------------------------------------
 * Project: Project Team 3
 * Author: Caleb Wesley Joines
 * Date: February 22, 2026
 *
 * File: Equipment.ts
 * Description:
 * Data class representing gym equipment in the domain model.
 * Contains only property definitions and sample data for testing.
 * --------------------------------------------
 */

class Equipment {
    name: string;
    isNotAvailable: boolean;
    weight: number;
    multiUse: boolean;
    weightLimit: number;
    location: string;

    constructor(
        name: string,
        isNotAvailable: boolean,
        weight: number,
        multiUse: boolean,
        weightLimit: number,
        location: string
    ) {
        this.name = name;
        this.isNotAvailable = isNotAvailable;
        this.weight = weight;
        this.multiUse = multiUse;
        this.weightLimit = weightLimit;
        this.location = location;
    }
}

// Sample Data
const equipmentList: Equipment[] = [
    new Equipment("Treadmill", false, 200, false, 300, "Cardio Room"),
    new Equipment("Dumbbells", false, 20, true, 100, "Weight Room"),
    new Equipment("Bench Press", true, 150, false, 400, "Strength Room")
];

export { Equipment, equipmentList };