import React, { useState } from 'react';
import { Text } from 'react-native';
import { formatKr, remainingDeposit } from '../logic/rules';
import { Button, Card, Field, Message, Screen, styles } from '../ui';

type Props = {
  balance: number;
  weeklyLimit: number;
  depositedThisWeek: number;
  onDeposit: (amount: number) => string | null; // error message, or null on success
  onBack: () => void;
};

export function WalletScreen({ balance, weeklyLimit, depositedThisWeek, onDeposit, onBack }: Props) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const deposit = () => {
    const value = Number(amount.trim());
    const err = amount.trim() === '' ? 'Enter an amount.' : onDeposit(value);
    if (err) {
      setError(err);
      setSuccess(null);
    } else {
      setError(null);
      setSuccess(`${formatKr(value)} deposited.`);
      setAmount('');
    }
  };

  return (
    <Screen title="Wallet" testID="wallet-screen">
      <Card>
        <Text style={styles.body} testID="wallet-balance">Balance: {formatKr(balance)}</Text>
        <Text style={styles.muted} testID="limit-remaining">
          You can deposit {formatKr(remainingDeposit(weeklyLimit, depositedThisWeek))} more this week (limit {formatKr(weeklyLimit)}).
        </Text>
      </Card>
      <Card>
        <Field label="Deposit amount (kr)" testID="deposit-amount" value={amount} onChangeText={setAmount} keyboardType="number-pad" />
        {error ? <Message kind="error" testID="deposit-error" text={error} /> : null}
        {success ? <Message kind="success" testID="deposit-success" text={success} /> : null}
        <Button label="Deposit" testID="deposit-submit" onPress={deposit} />
      </Card>
      <Button label="Back to lobby" testID="back-to-lobby" onPress={onBack} variant="secondary" />
    </Screen>
  );
}
