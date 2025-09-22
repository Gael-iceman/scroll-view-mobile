import React, { useMemo } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Product = {
  id: string;
  name: string;
  description: string;
  priceUsd: number;
};

export default function Home() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const products: Product[] = useMemo(
    () =>
      Array.from({ length: 50 }, (_, index) => ({
        id: String(index + 1),
        name: `item${index + 1}`,
        description: 'This item is very special you can buy it at',
        priceUsd: 19,
      })),
    []
  );

  return (
    <View style={[styles.screen, { backgroundColor: isDark ? '#0b1221' : '#f7fafc' }]}>
      <Text style={[styles.headerTitle, { color: isDark ? '#ffffff' : '#111827' }]}>Featured Items</Text>
      <Text style={[styles.headerSubtitle, { color: isDark ? '#cbd5e1' : '#374151' }]}>Browse and tap “View Item” to see details</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.row,
              {
                backgroundColor: isDark ? '#0f172a' : '#ffffff',
                borderColor: isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(17, 24, 39, 0.08)',
              },
            ]}
          >
            <View style={styles.rowTextContainer}>
              <Text style={[styles.itemName, { color: isDark ? '#e2e8f0' : '#111827' }]} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={[styles.itemDesc, { color: isDark ? '#cbd5e1' : '#374151' }]} numberOfLines={2}>
                {`${item.description} `}
                <Text style={[styles.price, { color: isDark ? '#22d3ee' : '#0ea5e9' }]}>{`${item.priceUsd} $`}</Text>
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`View ${item.name}`}
              onPress={() => Alert.alert('View item', `Opening ${item.name}`)}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: pressed ? '#fb923c' : '#f97316',
                  shadowOpacity: pressed ? 0.15 : 0.25,
                },
              ]}
            >
              <Text style={styles.buttonText}>View Item</Text>
            </Pressable>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    marginTop: 2,
    marginBottom: 12,
    fontSize: 13,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  rowTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.95,
  },
  price: {
    fontWeight: '900',
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f97316',
    shadowColor: '#f97316',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  separator: {
    height: 10,
    opacity: 0,
  },
});