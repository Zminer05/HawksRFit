import {useState} from "react";

/*Types*/
interface PRPayload { //Payload for setting a PR being sent to database to be saved 
  exercise: string; //Name of exercise
  value: number;    //PR value of exercise
}

/*PR Section Selections*/
interface PRSectionProps {
  exercises: string[]; //List of exercises to choose from
}

/*PR Section*/
function PRSection({ exercises }: PRSectionProps) {
  //State to track exercise selected in dropdown menu
  const [selectedExercise, setSelectedExercise] = // setSelectedExercise is future function meant to be used with profile page (will complete before end of sprint)
    useState<string>(exercises[0]);
  
  //State for input value of PR
  const [prInput, setPrInput] = useState<string>("");
  
  //State storing current PRs for each exercise
  const [prValues, setPrValues] =
    useState<Record<string, number>>({});

  //Function to handle saving a PR to the database
  const handleSetPR = async () => { // handleSetPR is future function meant to be used with profile page (will complete before end of sprint)
    const floatValue = parseFloat(prInput); //Convert input to number

    //Validate input
    if (isNaN(floatValue)) {
      alert("Please enter a valid number.");
      return;
    }

    //Create payload to send to database
    const payload: PRPayload = {
      exercise: selectedExercise,
      value: floatValue,
    };

    try {
      //Send POST request to database to save PR
      const response = await fetch("/", { //need to set up Database route before setting URL
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to save PR");

      //Update local state with new PR
      setPrValues((prev) => ({
        ...prev,
        [selectedExercise]: floatValue,
      }));

      //Clear input after successful save
      setPrInput("");
    } catch (error) {
      console.error("Error saving PR:", error);
      alert("Error saving PR to backend.");
    }
  };
}