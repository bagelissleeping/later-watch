import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface SettingItem {
  id: string;
  title: string;
  description: string;
  type: "toggle" | "button" | "info";
  value?: boolean;
}

export default function SettingsScreen() {
  const colors = useColors();
  const [settings, setSettings] = useState<SettingItem[]>([
    {
      id: "quota",
      title: "今日剩余 AI 总结次数",
      description: "5 / 10 次",
      type: "info",
    },
    {
      id: "upgrade",
      title: "升级至无限总结",
      description: "解锁无限制的 AI 内容总结功能",
      type: "button",
    },
    {
      id: "notifications",
      title: "启用提醒通知",
      description: "在内容准备好时接收通知",
      type: "toggle",
      value: true,
    },
    {
      id: "audio-speed",
      title: "音频播放速度",
      description: "1.0x（正常）",
      type: "button",
    },
    {
      id: "summary-style",
      title: "AI 总结风格",
      description: "简洁模式",
      type: "button",
    },
    {
      id: "dark-mode",
      title: "深色模式",
      description: "根据系统设置自动切换",
      type: "toggle",
      value: false,
    },
  ]);

  const handleToggle = (id: string) => {
    setSettings(
      settings.map((item) =>
        item.id === id ? { ...item, value: !item.value } : item
      )
    );
  };

  const renderSettingItem = (item: SettingItem) => {
    if (item.type === "info") {
      return (
        <View
          key={item.id}
          className="p-4 rounded-2xl mb-3"
          style={{
            backgroundColor: colors.warning,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text
            className="text-sm font-semibold"
            style={{ color: colors.foreground }}
          >
            {item.title}
          </Text>
          <Text className="text-base mt-1" style={{ color: colors.foreground }}>
            {item.description}
          </Text>
        </View>
      );
    }

    if (item.type === "button") {
      return (
        <Pressable
          key={item.id}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.7 : 1,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginBottom: 12,
              borderRadius: 12,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            },
          ]}
        >
          <View className="flex-1">
            <Text
              className="text-base font-semibold"
              style={{ color: colors.foreground }}
            >
              {item.title}
            </Text>
            <Text className="text-sm mt-1" style={{ color: colors.muted }}>
              {item.description}
            </Text>
          </View>
          <Text className="text-lg ml-2">›</Text>
        </Pressable>
      );
    }

    if (item.type === "toggle") {
      return (
        <View
          key={item.id}
          className="flex-row justify-between items-center p-4 rounded-2xl mb-3"
          style={{
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View className="flex-1">
            <Text
              className="text-base font-semibold"
              style={{ color: colors.foreground }}
            >
              {item.title}
            </Text>
            <Text className="text-sm mt-1" style={{ color: colors.muted }}>
              {item.description}
            </Text>
          </View>
          <Switch
            value={item.value || false}
            onValueChange={() => handleToggle(item.id)}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={item.value ? colors.background : colors.muted}
          />
        </View>
      );
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <Text
          className="text-3xl font-bold mb-6"
          style={{ color: colors.foreground }}
        >
          设置
        </Text>

        {/* Quota Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-semibold mb-3"
            style={{ color: colors.muted }}
          >
            配额管理
          </Text>
          {settings
            .filter((item) => item.id === "quota" || item.id === "upgrade")
            .map(renderSettingItem)}
        </View>

        {/* Notification Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-semibold mb-3"
            style={{ color: colors.muted }}
          >
            通知设置
          </Text>
          {settings
            .filter((item) => item.id === "notifications")
            .map(renderSettingItem)}
        </View>

        {/* Playback Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-semibold mb-3"
            style={{ color: colors.muted }}
          >
            播放设置
          </Text>
          {settings
            .filter((item) => item.id === "audio-speed" || item.id === "summary-style")
            .map(renderSettingItem)}
        </View>

        {/* Display Section */}
        <View className="mb-6">
          <Text
            className="text-sm font-semibold mb-3"
            style={{ color: colors.muted }}
          >
            显示设置
          </Text>
          {settings
            .filter((item) => item.id === "dark-mode")
            .map(renderSettingItem)}
        </View>

        {/* Footer */}
        <View className="mt-8 pt-6 border-t" style={{ borderTopColor: colors.border }}>
          <Text className="text-xs text-center" style={{ color: colors.muted }}>
            稍后一定看 v1.0.0
          </Text>
          <Text className="text-xs text-center mt-2" style={{ color: colors.muted }}>
            © 2026 稍后一定看 | 极简、高效、专注
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
