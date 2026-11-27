import React, { useState } from 'react';
import { Text } from 'react-native';
import { Button, Card, Field, Message, Screen, styles } from '../ui';

type Props = {
  onLogin: (email: string, password: string) => string | null; // returns an error message, or null on success
  notice?: string | null;
};

export function LoginScreen({ onLogin, notice }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => setError(onLogin(email, password));

  return (
    <Screen title="LuckyLotto" testID="login-screen">
      <Text style={styles.muted}>A fictional lottery app for practising test automation. No real money.</Text>
      {notice ? <Message kind="info" testID="login-notice" text={notice} /> : null}
      <Card>
        <Field label="Email" testID="login-email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Field label="Password" testID="login-password" value={password} onChangeText={setPassword} secureTextEntry onSubmitEditing={submit} />
        {error ? <Message kind="error" testID="login-error" text={error} /> : null}
        <Button label="Log in" testID="login-submit" onPress={submit} />
      </Card>
    </Screen>
  );
}
