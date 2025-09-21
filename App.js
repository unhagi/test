import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  // 状态管理，用于更新问候语
  const [greeting, setGreeting] = React.useState("你好，世界！");
  
  // 处理点击事件，改变问候语
  const handlePress = () => {
    setGreeting(greeting === "你好，世界！" ? "Hello, World!" : "你好，世界！");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.content}>
        {/* 问候文本 */}
        <Text style={styles.greetingText}>{greeting}</Text>
        
        {/* 切换语言的按钮 */}
        <TouchableOpacity 
          style={styles.button}
          onPress={handlePress}
        >
          <Text style={styles.buttonText}>
            切换语言
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// 样式定义
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  greetingText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    shadowColor: '#002',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
