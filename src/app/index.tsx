import { getShares } from "@/api/market";
import ShareRow from "@/components/ShareRow";
import { useAsync } from "@/hooks/useAsync";
import {
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  Button,
  FlatList,
} from "react-native";

import { theme } from "@/theme";

export default function Index() {
  const { state, reload, refreshing } = useAsync(getShares);
  if (state.status === "loading") {
    return (
      <View style={styles.centred}>
        <ActivityIndicator />
      </View>
    );
  }
  if (state.status === "error") {
    return (
      <View style={styles.centred}>
        <Text>{state.error}</Text>
        <Button title="Retry" onPress={reload} />
      </View>
    );
  }
  return (
    <View style={styles.container}>

      <FlatList
        data={state.data}
        keyExtractor={(item) => item.ticker}
        renderItem={({ item }) => <ShareRow share={item} />}
        contentInsetAdjustmentBehavior="automatic"
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, backgroundColor: "#eee" }} />
        )}
        contentContainerStyle={{ padding: theme.spacing.md }}
        onRefresh={reload}
        refreshing={refreshing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centred: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
