import { useThemeColor } from '@/_hooks/use-theme-color';
import { View, type ViewProps } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  safe?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
};

export function ThemedView({ 
  style, 
  lightColor, 
  darkColor, 
  safe = false,
  edges = ['top', 'bottom'],
  ...otherProps 
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background') || '#0F172A';
  const insets = useSafeAreaInsets();

  if (safe) {
    // SafeAreaView: tüm kenarları otomatik hesaplar
    return (
      <SafeAreaView
        edges={edges}
        style={[{ backgroundColor, flex: 1 }, style]}
        {...otherProps}
      />
    );
  }

  // safe={false} olsa bile sadece üstten insets uygula
  // Böylece hiçbir ekranda yazılar Dynamic Island / notch'a taşmaz
  return (
    <View
      style={[
        { 
          backgroundColor, 
          flex: 1,
          paddingTop: insets.top // ← Tüm ekranlar için otomatik notch koruması
        }, 
        style
      ]}
      {...otherProps}
    />
  );
}