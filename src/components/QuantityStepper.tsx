import { View, Text, StyleSheet, Button } from "react-native";
import { theme } from "@/theme";
import { memo, useState } from "react";

type QuantityStepperProps = {
  value: number;
  max: number;
  onChange: (newValue: number) => void;
};

function QuantityStepper({ value, max, onChange }: QuantityStepperProps) {
  const stepUp = () => {
    onChange(value + 1);
  };
  const stepDown = () => {
    onChange(value - 1);
  };
  return (
    <View style={styles.row}>
    <Button title="-" onPress={stepDown} disabled={value <= 1}/>
    <Text>{value}</Text>
    <Button title="+" onPress={stepUp} disabled={value >= max}/>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.md,
  },
});

export default QuantityStepper;
