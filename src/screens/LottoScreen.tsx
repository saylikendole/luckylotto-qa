import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatKr, MAX_NUMBER, NUMBERS_PER_TICKET, quickPick, TICKET_PRICE, validateTicketNumbers } from '../logic/rules';
import { Button, Card, colors, Message, Screen, styles } from '../ui';

type Props = {
  balance: number;
  onBuy: (numbers: number[]) => { error: string } | { ticketId: string };
  onBack: () => void;
};

const ALL_NUMBERS = Array.from({ length: MAX_NUMBER }, (_, i) => i + 1);

export function LottoScreen({ balance, onBuy, onBack }: Props) {
  const [selected, setSelected] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<{ id: string; numbers: number[] } | null>(null);

  const toggle = (n: number) => {
    setTicket(null);
    if (selected.includes(n)) {
      setSelected(selected.filter((x) => x !== n));
      setError(null);
      return;
    }
    if (selected.length >= NUMBERS_PER_TICKET) {
      setError(`You have already picked ${NUMBERS_PER_TICKET} numbers. Remove one first.`);
      return;
    }
    setSelected([...selected, n].sort((a, b) => a - b));
    setError(null);
  };

  const buy = () => {
    const check = validateTicketNumbers(selected);
    if (!check.ok) return setError(check.error);
    const result = onBuy(selected);
    if ('error' in result) return setError(result.error);
    setTicket({ id: result.ticketId, numbers: selected });
    setSelected([]);
    setError(null);
  };

  return (
    <Screen title="Lotto" testID="lotto-screen">
      <Text style={styles.muted}>
        Pick {NUMBERS_PER_TICKET} numbers from 1 to {MAX_NUMBER}. One ticket costs {formatKr(TICKET_PRICE)}.
      </Text>
      <Text style={styles.body} testID="lotto-balance">Balance: {formatKr(balance)}</Text>
      <Card>
        <View style={grid.wrap}>
          {ALL_NUMBERS.map((n) => {
            const isOn = selected.includes(n);
            return (
              <Pressable
                key={n}
                testID={`number-${n}`}
                role="checkbox"
                aria-label={`Number ${n}`}
                aria-checked={isOn}
                onPress={() => toggle(n)}
                style={[grid.cell, isOn && grid.cellOn]}
              >
                <Text style={[grid.text, isOn && grid.textOn]}>{n}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.body} testID="lotto-selected-count">
          Selected: {selected.length} / {NUMBERS_PER_TICKET}
        </Text>
      </Card>
      {error ? <Message kind="error" testID="lotto-error" text={error} /> : null}
      {ticket ? (
        <View testID="ticket-confirmation">
          <Message kind="success" testID="ticket-id" text={`Ticket ${ticket.id} bought`} />
          <Text style={styles.muted} testID="ticket-numbers">Your numbers: {ticket.numbers.join(', ')}</Text>
        </View>
      ) : null}
      <Button label={`Buy ticket (${formatKr(TICKET_PRICE)})`} testID="lotto-buy" onPress={buy} />
      <Button label="Quick pick" testID="lotto-quickpick" onPress={() => { setTicket(null); setError(null); setSelected(quickPick()); }} variant="secondary" />
      <Button label="Clear" testID="lotto-clear" onPress={() => { setSelected([]); setError(null); }} variant="secondary" />
      <Button label="Back to lobby" testID="back-to-lobby" onPress={onBack} variant="secondary" />
    </Screen>
  );
}

const grid = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  cell: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  cellOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  text: { fontSize: 16, color: colors.text },
  textOn: { fontWeight: '700' },
});
