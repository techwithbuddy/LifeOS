import React, { useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Card, ScreenHeader } from '@/src/components/ui';
import { aiQuickPrompts } from '@/src/data/mockData';
import { aiServiceConfig } from '@/src/services/aiService';
import { useLifeOS } from '@/src/state/LifeOSContext';
import { colors, layout, radius, spacing, typography } from '@/src/theme';

export default function AIAssistantScreen() {
  const { aiMessages, sendPromptToAssistant, clearAIMessages } = useLifeOS();
  const [input, setInput] = useState('');
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const handleSend = async (text?: string) => {
    const prompt = (text ?? input).trim();
    if (!prompt) return;
    if (!text) setInput('');
    await sendPromptToAssistant(prompt);
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 60);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <ScreenHeader
            title="AI Assistant"
            subtitle="FastAPI backend ready"
            rightElement={
              <Pressable
                onPress={clearAIMessages}
                hitSlop={10}
                style={({ pressed }) => [styles.clearBtn, pressed && { opacity: 0.7 }]}
              >
                <Ionicons name="refresh-outline" size={18} color={colors.textSecondary} />
              </Pressable>
            }
          />

          <Card variant="accent" style={styles.statusCard}>
            <View style={styles.statusRow}>
              <Badge
                label={
                  aiServiceConfig.endpointConfigured
                    ? 'Connected'
                    : 'Not Connected · UI Prototype'
                }
                tone={aiServiceConfig.endpointConfigured ? 'success' : 'blue'}
              />
              <Text style={typography.caption}>{aiServiceConfig.targetBackend}</Text>
            </View>
            <Text style={typography.caption}>
              No API keys are embedded and no fake AI responses are generated. Sending a
              message verifies the typed request flow until Phase 2 connects FastAPI.
            </Text>
          </Card>

          <ScrollView
            ref={scrollRef}
            style={styles.chatArea}
            contentContainerStyle={styles.chatContent}
            showsVerticalScrollIndicator={false}
          >
            {aiMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <View
                  key={msg.id}
                  style={[
                    styles.bubble,
                    isUser ? styles.userBubble : styles.systemBubble,
                  ]}
                >
                  {!isUser ? (
                    <View style={styles.systemHeader}>
                      <Ionicons name="sparkles" size={13} color={colors.purpleLight} />
                      <Text style={styles.systemLabel}>LifeOS System Notice</Text>
                    </View>
                  ) : null}
                  <Text style={isUser ? styles.userText : styles.systemText}>
                    {msg.content}
                  </Text>
                  <Text style={styles.timestamp}>{msg.timestamp}</Text>
                </View>
              );
            })}

            <View style={styles.promptsBlock}>
              <Text style={typography.label}>Sample Prompts</Text>
              <View style={styles.promptWrap}>
                {aiQuickPrompts.map((prompt) => (
                  <Pressable
                    key={prompt}
                    onPress={() => handleSend(prompt)}
                    style={({ pressed }) => [
                      styles.promptChip,
                      pressed && { opacity: 0.78 },
                    ]}
                  >
                    <Text style={styles.promptText}>{prompt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.composer}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Write a prompt to test the flow..."
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              returnKeyType="send"
              onSubmitEditing={() => handleSend()}
            />
            <Pressable
              onPress={() => handleSend()}
              disabled={!input.trim()}
              style={({ pressed }) => [
                styles.sendBtn,
                !input.trim() && styles.sendBtnDisabled,
                pressed && { opacity: 0.85 },
              ]}
            >
              <Ionicons name="arrow-up" size={20} color={colors.textPrimary} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  clearBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCard: {
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    gap: spacing.md,
    paddingBottom: spacing.base,
  },
  bubble: {
    maxWidth: '88%',
    borderRadius: radius.lg,
    padding: spacing.base,
    gap: 6,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.purple,
    borderBottomRightRadius: 6,
  },
  systemBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomLeftRadius: 6,
  },
  systemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  systemLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.purpleLight,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  userText: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
  },
  systemText: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  timestamp: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.45)',
    alignSelf: 'flex-end',
  },
  promptsBlock: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  promptWrap: {
    gap: spacing.sm,
  },
  promptChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
  },
  promptText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.xl,
    paddingLeft: spacing.base,
    paddingRight: 6,
    paddingVertical: 6,
    marginTop: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 8,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.4,
  },
});
