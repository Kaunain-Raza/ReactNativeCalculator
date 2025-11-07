import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  LayoutAnimation,
  Dimensions,
} from "react-native";

// Optional: Sound effect placeholder
// import { Audio } from 'expo-av';

const CalculatorApp = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  // Handles button press logic including operations and evaluation
  const handlePress = (value: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "⌫") {
      setExpression(expression.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const evalResult = eval(expression.replace("^", "**"));
        setResult(evalResult.toString());
        // Optional: Save to AsyncStorage here
      } catch {
        setResult("Error");
      }
      return;
    }

    if (value === "√") {
      try {
        const num = parseFloat(expression);
        if (!isNaN(num)) {
          setResult(Math.sqrt(num).toString());
        } else {
          setResult("Error");
        }
      } catch {
        setResult("Error");
      }
      return;
    }

    // Optional: Play sound effect
    // playClickSound();

    setExpression(expression + value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.expressionText}>{expression || "0"}</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {[
          ["7", "8", "9", "/"],
          ["4", "5", "6", "*"],
          ["1", "2", "3", "-"],
          ["0", ".", "=", "+"],
          ["C", "⌫", "√", "^"],
        ].map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  btn === "=" && { backgroundColor: "#4CAF50" },
                  btn === "C" && { backgroundColor: "#f44336" },
                  btn === "⌫" && { backgroundColor: "#FF9800" },
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default CalculatorApp;

const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "flex-end",
  },
  displayContainer: {
    padding: 20,
    alignItems: "flex-end",
  },
  expressionText: {
    fontSize: 32,
    color: "#aaa",
  },
  resultText: {
    fontSize: 48,
    color: "#fff",
    fontWeight: "bold",
  },
  buttonsContainer: {
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 8,
    flexWrap: "wrap",
  },
  button: {
    backgroundColor: "#333",
    width: screenWidth / 5 - 12,
    height: screenWidth / 5 - 12,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },
  buttonText: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
});
