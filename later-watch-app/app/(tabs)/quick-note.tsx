import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

export default function QuickNoteScreen() {
  const colors = useColors();
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [content, setContent] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleSave = () => {
    if (content.trim()) {
      // Save logic would go here
      setContent("");
      setInputMode("voice");
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 justify-center gap-8">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold" style={{ color: colors.foreground }}>
              快速记录
            </Text>
            <Text className="text-base" style={{ color: colors.muted }}>
              捕获您的想法和灵感
            </Text>
          </View>

          {/* Voice Input Button */}
          <View className="items-center gap-6">
            <Pressable
              onPress={() => {
                setInputMode("voice");
                setIsRecording(!isRecording);
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: colors.primary,
                  justifyContent: "center",
                  alignItems: "center",
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
            >
              <Text className="text-5xl">{isRecording ? "⏹️" : "🎤"}</Text>
            </Pressable>

            {isRecording && (
              <View className="items-center gap-2">
                <View
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.warning }}
                />
                <Text className="text-sm" style={{ color: colors.muted }}>
                  录音中...
                </Text>
              </View>
            )}
          </View>

          {/* Recognition Result */}
          {content && (
            <View
              className="p-4 rounded-2xl min-h-24"
              style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }}
            >
              <Text className="text-sm" style={{ color: colors.muted }}>
                识别结果
              </Text>
              <Text
                className="text-lg leading-relaxed mt-2"
                style={{ color: colors.foreground }}
              >
                {content}
              </Text>
            </View>
          )}

          {/* Text Input */}
          {inputMode === "text" && (
            <View
              className="p-4 rounded-2xl border"
              style={{ borderColor: colors.border }}
            >
              <TextInput
                placeholder="输入您的想法..."
                placeholderTextColor={colors.muted}
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={4}
                style={{
                  color: colors.foreground,
                  fontSize: 16,
                  fontFamily: "System",
                }}
              />
            </View>
          )}

          {/* Mode Toggle */}
          <View className="flex-row gap-3 justify-center">
            <Pressable
              onPress={() => {
                setInputMode("voice");
                setIsRecording(false);
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: inputMode === "voice" ? colors.primary : colors.surface,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={{
                  color: inputMode === "voice" ? colors.background : colors.foreground,
                  fontWeight: "500",
                }}
              >
                语音
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setInputMode("text");
                setIsRecording(false);
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: inputMode === "text" ? colors.primary : colors.surface,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={{
                  color: inputMode === "text" ? colors.background : colors.foreground,
                  fontWeight: "500",
                }}
              >
                文字
              </Text>
            </Pressable>
          </View>

          {/* Save Button */}
          {content && (
            <Pressable
              onPress={handleSave}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.8 : 1,
                  paddingVertical: 12,
                  borderRadius: 12,
                  backgroundColor: colors.success,
                  alignItems: "center",
                },
              ]}
            >
              <Text
                className="font-semibold text-base"
                style={{ color: colors.foreground }}
              >
                保存
              </Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
