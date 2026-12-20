import { formatMoney } from "@/utils/formatMoney";
import { Share } from "@/types";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "@/theme";
import { memo } from "react";

type ShareRowProps = {
  share: Share;
};

function ShareRow({ share }: ShareRowProps) {
  const colour = share.changePence > 0 ? theme.colours.up : theme.colours.down;
  return (
    <View style={styles.row}>
      <Text>{share.name}</Text>
      <View style={styles.right}>
      <Text>{formatMoney(share.pricePence)}</Text>
      <Text style={{ color: colour }}>{formatMoney(share.changePence)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.md,
  },
  right: {
    alignItems: "flex-end",
  },
});

export default memo(ShareRow);
