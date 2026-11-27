import React, { useState } from 'react';
import { Text } from 'react-native';
import { BREAK_DAYS, formatKr } from '../logic/rules';
import { Button, Card, Field, Message, Screen, styles } from '../ui';

type Props = {
  weeklyLimit: number;
  pendingLimit: { amount: number; effectiveAt: Date } | null;
  onChangeLimit: (amount: number) => { error: string } | { message: string };
  onTakeBreak: () => void;
  onBack: () => void;
};

export function ResponsibleScreen({ weeklyLimit, pendingLimit, onChangeLimit, onTakeBreak, onBack }: Props) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);
  const [confirming, setConfirming] = useState(false);

  const save = () => {
    const r = onChangeLimit(Number(value.trim() === '' ? NaN : value.trim()));
    setResult('error' in r ? { kind: 'error', text: r.error } : { kind: 'success', text: r.message });
    if (!('error' in r)) setValue('');
  };

  return (
    <Screen title="Responsible gaming" testID="responsible-screen">
      <Card>
        <Text style={styles.body} testID="limit-current">Weekly deposit limit: {formatKr(weeklyLimit)}</Text>
        {pendingLimit ? (
          <Text style={styles.muted} testID="limit-pending">
            Pending increase to {formatKr(pendingLimit.amount)} from {pendingLimit.effectiveAt.toISOString().slice(0, 16).replace('T', ' ')} UTC
          </Text>
        ) : null}
        <Text style={styles.muted}>Lowering your limit applies at once. Raising it takes effect after 24 hours.</Text>
        <Field label="New weekly limit (kr)" testID="limit-input" value={value} onChangeText={setValue} keyboardType="number-pad" />
        {result ? <Message kind={result.kind} testID="limit-message" text={result.text} /> : null}
        <Button label="Save limit" testID="limit-save" onPress={save} />
      </Card>
      <Card>
        <Text style={styles.body}>Take a break</Text>
        <Text style={styles.muted}>You will be logged out and cannot log in for {BREAK_DAYS} days.</Text>
        {confirming ? (
          <>
            <Message kind="error" testID="break-warning" text={`Are you sure? This cannot be undone for ${BREAK_DAYS} days.`} />
            <Button label="Yes, take a break" testID="break-confirm" onPress={onTakeBreak} variant="danger" />
            <Button label="Cancel" testID="break-cancel" onPress={() => setConfirming(false)} variant="secondary" />
          </>
        ) : (
          <Button label={`Take a ${BREAK_DAYS}-day break`} testID="break-start" onPress={() => setConfirming(true)} variant="danger" />
        )}
      </Card>
      <Button label="Back to lobby" testID="back-to-lobby" onPress={onBack} variant="secondary" />
    </Screen>
  );
}
