import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface ContentItem {
  id: string;
  title: string;
  summary: string;
  status: "pending" | "completed" | "idea";
  playable: boolean;
  timestamp: string;
}

// Mock data
const mockItems: ContentItem[] = [
  {
    id: "1",
    title: "React 19 新特性介绍",
    summary: "React 19 带来了编译器优化和新的 Hook API，提高了开发效率。",
    status: "pending",
    playable: true,
    timestamp: "2小时前",
  },
  {
    id: "2",
    title: "极简主义设计原则",
    summary: "通过减少视觉干扰和突出核心功能，提升用户专注力。",
    status: "pending",
    playable: true,
    timestamp: "5小时前",
  },
  {
    id: "3",
    title: "移动应用性能优化",
    summary: "讨论了列表渲染、图片加载和内存管理的最佳实践。",
    status: "completed",
    playable: false,
    timestamp: "1天前",
  },
  {
    id: "4",
    title: "用户体验设计思考",
    summary: "为注意力不集中的用户设计应用时需要考虑的要点。",
    status: "idea",
    playable: false,
    timestamp: "2天前",
  },
];

export default function InboxScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"pending" | "completed" | "idea">("pending");

  const filteredItems = mockItems.filter((item) => item.status === activeTab);

  const renderItem = ({ item }: { item: ContentItem }) => (
    <Pressable
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        },
      ]}
      className="mb-3 rounded-2xl p-4"
    >
      <View className="flex-row justify-between items-start mb-2">
        <Text
          className="flex-1 text-lg font-semibold"
          style={{ color: colors.foreground }}
          numberOfLines={2}
        >
          {item.title}
        </Text>
        {item.playable && (
          <View
            className="ml-2 px-2 py-1 rounded-full"
            style={{ backgroundColor: colors.success }}
          >
            <Text className="text-xs font-medium" style={{ color: colors.foreground }}>
              可播放
            </Text>
          </View>
        )}
      </View>
      <Text
        className="text-sm leading-relaxed mb-3"
        style={{ color: colors.muted }}
        numberOfLines={2}
      >
        {item.summary}
      </Text>
      <Text className="text-xs" style={{ color: colors.muted }}>
        {item.timestamp}
      </Text>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-4">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-3xl font-bold" style={{ color: colors.foreground }}>
          稍后一定看
        </Text>
        <Pressable
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, backgroundColor: colors.primary }]}
          className="w-10 h-10 rounded-full items-center justify-center"
        >
          <Text className="text-xl">✏️</Text>
        </Pressable>
      </View>

      {/* Filter Tabs */}
      <View className="flex-row gap-3 mb-6">
        {["pending", "completed", "idea"].map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.8 : 1,
                backgroundColor: activeTab === tab ? colors.primary : colors.surface,
                borderWidth: 1,
                borderColor: colors.border,
              },
            ]}
            className="px-4 py-2 rounded-full"
          >
            <Text
              className="text-sm font-medium"
              style={{
                color: activeTab === tab ? colors.background : colors.foreground,
              }}
            >
              {tab === "pending" ? "待回顾" : tab === "completed" ? "已完成" : "想法"}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Content List */}
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {filteredItems.length === 0 && (
        <View className="flex-1 items-center justify-center py-12">
          <Text className="text-lg" style={{ color: colors.muted }}>
            暂无内容
          </Text>
        </View>
      )}
    </ScreenContainer>
  );
}
