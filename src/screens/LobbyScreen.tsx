import React from 'react';
import { Text } from 'react-native';
import { formatKr } from '../logic/rules';
import { Button, Card, Screen, styles } from '../ui';

type Props = {
  name: string;
  balance: number;
  ticketCount: number;
  go: (screen: 'lotto' | 'wallet' | 'responsible') => void;
  onLogout: () => void;
};

export function LobbyScreen({ name, balance, ticketCount, go, onLogout }: Props) {
  return (
    <Screen title="Lobby" testID="lobby-screen">
      <Card>
        <Text style={styles.body} testID="lobby-welcome">Welcome, {name}</Text>
        <Text style={styles.body} testID="lobby-balance">Balance: {formatKr(balance)}</Text>
        <Text style={styles.muted} testID="lobby-ticket-count">Tickets bought today: {ticketCount}</Text>
      </Card>
      <Button label="Play Lotto" testID="nav-lotto" onPress={() => go('lotto')} />
      <Button label="Wallet" testID="nav-wallet" onPress={() => go('wallet')} />
      <Button label="Responsible gaming" testID="nav-responsible" onPress={() => go('responsible')} variant="secondary" />
      <Button label="Log out" testID="logout" onPress={onLogout} variant="secondary" />
    </Screen>
  );
}
