import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function ReviewScreen() {
  const colors = useColors();
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.35);
  const [speed, setSpeed] = useState(1.0);

  const mockContent = {
    title: "React 19 新特性介绍",
    summary:
      "React 19 引入了编译器优化，显著提升了应用性能。新的 Hook API 使得状态管理更加直观。此外，React 还改进了错误边界处理，提供了更好的开发者体验。这个版本标志着 React 生态的重要进步，预计将被广泛采用。",
    sourceUrl: "https://react.dev",
    duration: 300,
    currentTime: 105,
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <ScreenContainer edges={["top", "left", "right", "bottom"]} className="p-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="flex-row items-center mb-6">
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, backgroundColor: colors.surface }]}
          className="w-10 h-10 rounded-full items-center justify-center"
        >
            <Text className="text-xl">←</Text>
          </Pressable>
          <Text
            className="flex-1 text-xl font-bold ml-4"
            style={{ color: colors.foreground }}
            numberOfLines={2}
          >
            {mockContent.title}
          </Text>
        </View>

        {/* AI Summary */}
        <View className="mb-8">
          <Text
            className="text-sm font-semibold mb-4"
            style={{ color: colors.muted }}
          >
            AI 总结
          </Text>
          <Text
            className="text-lg leading-relaxed text-center"
            style={{ color: colors.foreground }}
          >
            {mockContent.summary}
          </Text>
        </View>

        {/* Source Link */}
        <Pressable
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 8,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              marginBottom: 24,
            },
          ]}
        >
          <Text
            className="text-sm font-semibold"
            style={{ color: colors.primary }}
          >
            查看原文 →
          </Text>
          <Text className="text-xs mt-1" style={{ color: colors.muted }}>
            {mockContent.sourceUrl}
          </Text>
        </Pressable>

        {/* Reminder */}
        <View className="mb-8 p-4 rounded-2xl" style={{ backgroundColor: colors.surface }}>
          <View className="flex-row items-center">
            <Text className="text-xl mr-3">🔔</Text>
            <View className="flex-1">
              <Text
                className="text-sm font-semibold"
                style={{ color: colors.foreground }}
              >
                提醒设置
              </Text>
              <Text className="text-xs mt-1" style={{ color: colors.muted }}>
                明天 10:00
              </Text>
            </View>
            <Text className="text-lg" style={{ color: colors.primary }}>
              ›
            </Text>
          </View>
        </View>

        {/* Audio Player */}
        <View
          className="p-4 rounded-2xl"
          style={{
            backgroundColor: colors.primary,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          {/* Play Button */}
          <View className="flex-row items-center justify-center mb-6">
            <Pressable
              onPress={() => setIsPlaying(!isPlaying)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: colors.background,
                  justifyContent: "center",
                  alignItems: "center",
                },
              ]}
            >
              <Text className="text-2xl">{isPlaying ? "⏸️" : "▶️"}</Text>
            </Pressable>
          </View>

          {/* Progress Bar */}
          <View className="mb-4">
            <View
              className="h-1 rounded-full"
              style={{ backgroundColor: colors.background }}
            >
              <View
                className="h-1 rounded-full"
                style={{
                  backgroundColor: colors.background,
                  width: `${progress * 100}%`,
                }}
              />
            </View>
            <View className="flex-row justify-between mt-2">
              <Text
                className="text-xs"
                style={{ color: colors.background }}
              >
                {formatTime(mockContent.currentTime)}
              </Text>
              <Text
                className="text-xs"
                style={{ color: colors.background }}
              >
                {formatTime(mockContent.duration)}
              </Text>
            </View>
          </View>

          {/* Speed Control */}
          <View className="flex-row justify-around">
            {[0.75, 1.0, 1.25, 1.5].map((s) => (
              <Pressable
                key={s}
                onPress={() => setSpeed(s)}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 6,
                    backgroundColor:
                      speed === s ? colors.background : "transparent",
                  },
                ]}
              >
                <Text
                  className="text-xs font-semibold"
                  style={{
                    color: speed === s ? colors.primary : colors.background,
                  }}
                >
                  {s}x
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Mark as Done */}
        <Pressable
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.8 : 1,
              paddingVertical: 12,
              borderRadius: 12,
              backgroundColor: colors.success,
              alignItems: "center",
              marginTop: 24,
            },
          ]}
        >
          <Text
            className="font-semibold text-base"
            style={{ color: colors.foreground }}
          >
            标记为已完成
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
