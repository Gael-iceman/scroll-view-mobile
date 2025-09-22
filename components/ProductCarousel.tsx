import React, { useRef } from 'react';
import { View, FlatList, Pressable, Text, Dimensions } from 'react-native';

const ITEM_WIDTH = Math.min(280, Math.floor(Dimensions.get('window').width * 0.8));

export function ProductCarousel({ data }: { data: Array<{ id: string; title: string }> }) {
  const listRef = useRef<FlatList>(null);
  const indexRef = useRef(0);

  const scrollTo = (nextIndex: number) => {
    indexRef.current = Math.max(0, Math.min(data.length - 1, nextIndex));
    listRef.current?.scrollToIndex({ index: indexRef.current, animated: true });
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Pressable onPress={() => scrollTo(indexRef.current - 1)} style={{ padding: 8 }}>
        <Text>{'‹'}</Text>
      </Pressable>

      <FlatList
        ref={listRef}
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width: ITEM_WIDTH, marginRight: 12, padding: 16, backgroundColor: '#fff', borderRadius: 12 }}>
            <Text style={{ fontWeight: '600' }}>{item.title}</Text>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: ITEM_WIDTH + 12,
          offset: (ITEM_WIDTH + 12) * index,
          index,
        })}
        onViewableItemsChanged={({ viewableItems }) => {
          if (viewableItems[0]?.index != null) indexRef.current = viewableItems[0].index;
        }}
        viewabilityConfig={{ itemVisiblePercentThreshold: 51 }}
      />

      <Pressable onPress={() => scrollTo(indexRef.current + 1)} style={{ padding: 8 }}>
        <Text>{'›'}</Text>
      </Pressable>
    </View>
  );
}