import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { breakEndDate, login, msgOnBreak } from './src/logic/auth';
import {
  canBuyTicket,
  changeWeeklyLimit,
  DEFAULT_WEEKLY_LIMIT,
  formatKr,
  TICKET_PRICE,
  validateDeposit,
} from './src/logic/rules';
import { Account, createDemoAccounts } from './src/logic/users';
import { LobbyScreen } from './src/screens/LobbyScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { LottoScreen } from './src/screens/LottoScreen';
import { ResponsibleScreen } from './src/screens/ResponsibleScreen';
import { WalletScreen } from './src/screens/WalletScreen';

type ScreenName = 'login' | 'lobby' | 'lotto' | 'wallet' | 'responsible';

// All state lives in memory. Reloading the app resets everything,
// which keeps every automated test independent of the others.
export default function App() {
  const [accounts, setAccounts] = useState<Account[]>(() => createDemoAccounts());
  const [user, setUser] = useState<Account | null>(null);
  const [screen, setScreen] = useState<ScreenName>('login');
  const [notice, setNotice] = useState<string | null>(null);

  const [balance, setBalance] = useState(0);
  const [ticketsToday, setTicketsToday] = useState(0);
  const [ticketCounter, setTicketCounter] = useState(0);
  const [weeklyLimit, setWeeklyLimit] = useState(DEFAULT_WEEKLY_LIMIT);
  const [depositedThisWeek, setDepositedThisWeek] = useState(0);
  const [pendingLimit, setPendingLimit] = useState<{ amount: number; effectiveAt: Date } | null>(null);

  const handleLogin = (email: string, password: string): string | null => {
    const result = login(accounts, email, password, new Date());
    if (!result.ok) return result.error;
    setUser(result.account);
    setBalance(result.account.startingBalance);
    setTicketsToday(0);
    setWeeklyLimit(DEFAULT_WEEKLY_LIMIT);
    setDepositedThisWeek(0);
    setPendingLimit(null);
    setNotice(null);
    setScreen('lobby');
    return null;
  };

  const logout = (message: string | null = null) => {
    setUser(null);
    setNotice(message);
    setScreen('login');
  };

  const buyTicket = (numbers: number[]) => {
    const check = canBuyTicket(balance, ticketsToday);
    if (!check.ok) return { error: check.error };
    const next = ticketCounter + 1;
    setTicketCounter(next);
    setTicketsToday(ticketsToday + 1);
    setBalance(balance - TICKET_PRICE);
    return { ticketId: `LL-${String(next).padStart(4, '0')}`, numbers };
  };

  const deposit = (amount: number): string | null => {
    const check = validateDeposit(amount, weeklyLimit, depositedThisWeek);
    if (!check.ok) return check.error;
    setBalance(balance + amount);
    setDepositedThisWeek(depositedThisWeek + amount);
    return null;
  };

  const changeLimit = (amount: number) => {
    const r = changeWeeklyLimit(weeklyLimit, amount, new Date());
    if (!r.ok) return { error: r.error };
    if (r.kind === 'immediate') {
      setWeeklyLimit(r.newLimit);
      setPendingLimit(null);
      return { message: `Your weekly limit is now ${formatKr(r.newLimit)}.` };
    }
    setPendingLimit({ amount: r.newLimit, effectiveAt: r.effectiveAt });
    return { message: `Your new limit of ${formatKr(r.newLimit)} will apply in 24 hours.` };
  };

  const takeBreak = () => {
    if (!user) return;
    const until = breakEndDate(new Date());
    setAccounts(accounts.map((a) => (a.email === user.email ? { ...a, breakUntil: until } : a)));
    logout(msgOnBreak(until));
  };

  const back = () => setScreen('lobby');

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'login' || !user ? (
        <LoginScreen onLogin={handleLogin} notice={notice} />
      ) : screen === 'lobby' ? (
        <LobbyScreen name={user.name} balance={balance} ticketCount={ticketsToday} go={setScreen} onLogout={() => logout()} />
      ) : screen === 'lotto' ? (
        <LottoScreen balance={balance} onBuy={buyTicket} onBack={back} />
      ) : screen === 'wallet' ? (
        <WalletScreen balance={balance} weeklyLimit={weeklyLimit} depositedThisWeek={depositedThisWeek} onDeposit={deposit} onBack={back} />
      ) : (
        <ResponsibleScreen weeklyLimit={weeklyLimit} pendingLimit={pendingLimit} onChangeLimit={changeLimit} onTakeBreak={takeBreak} onBack={back} />
      )}
    </>
  );
}
