import { useState } from "react";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [bmiCategory, setBmiCategory] = useState("");

  function calculateBMI() {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setBmi(null);
      setBmiCategory(
        "Please enter valid positive numbers for weight and height."
      );
      return;
    }

    // cm -> m
    const heightInMeters = h / 100;

    const bmiValue = w / (heightInMeters * heightInMeters);
    const roundedBmi = bmiValue.toFixed(2);

    setBmi(roundedBmi);

    if (bmiValue < 18.5) {
      setBmiCategory("Underweight");
    } else if (bmiValue < 25) {
      setBmiCategory("Normal weight");
    } else if (bmiValue < 30) {
      setBmiCategory("Overweight");
    } else if (bmiValue < 35) {
      setBmiCategory("Obesity class I");
    } else if (bmiValue < 40) {
      setBmiCategory("Obesity class II");
    } else {
      setBmiCategory("Obesity class III");
    }
  }

  return (
    <div className="bmi-calculator">
      <h2>BMI Calculator</h2>

      <div className="inputs">
        <div className="field">
          <h3>Weight</h3>
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="field">
          <h3>Height</h3>
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>
      </div>

      <button onClick={calculateBMI}>Calculate</button>
      <div className="message">
        {bmi && <p>Your BMI is {bmi}.</p>}
        {bmiCategory ? (
          <p>Your BMI category is "{bmiCategory}".</p>
        ) : (
          <p>Please calculate your BMI first.</p>
        )}
      </div>
    </div>
  );
}
