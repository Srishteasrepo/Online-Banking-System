
import React, { useEffect, useState } from "react";
import API from "../services/api";

import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { ArrowDownToLine, ArrowUpFromLine, Send } from 'lucide-react';

export const Dashboard = () => {

  const [balance, setBalance] = useState(0);

  const [transferData, setTransferData] = useState({
    toId: '',
    amount: ''
  });

  const [isTransferring, setIsTransferring] = useState(false);

  // ✅ Fetch balance
  const fetchBalance = async () => {
    try {
      const res = await API.get("/account/balance");
      setBalance(res.data.balance);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  // ✅ Deposit
  const handleDeposit = async () => {
    try {
      await API.post("/account/deposit?amount=100");
      fetchBalance();
    } catch (err) {
      console.error(err);
      alert("Deposit failed");
    }
  };

  // ✅ Withdraw
  const handleWithdraw = async () => {
    try {
      await API.post("/account/withdraw?amount=100");
      fetchBalance();
    } catch (err) {
      console.error(err);
      alert("Withdraw failed");
    }
  };

  // ✅ Transfer
  const handleTransfer = async (e) => {
    e.preventDefault();

    try {
      setIsTransferring(true);

      await API.post(
        `/account/transfer?toAccountId=${transferData.toId}&amount=${transferData.amount}`
      );

      alert("Transfer successful!");

      setTransferData({
        toId: '',
        amount: ''
      });

      fetchBalance();

    } catch (err) {
      console.error(err);
      alert("Transfer failed");
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <div className="page-container" style={{ alignItems: 'flex-start', paddingTop: '2rem' }}>
      <div className="dashboard-container animate-fade-in" style={{ margin: '0 auto' }}>

        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back</p>
          </div>
        </header>

        {/* ✅ BALANCE */}
        <Card className="balance-card">
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
            Current Balance
          </p>

          <div className="balance-amount">
            <p>Available Balance</p>
            <h2>₹{balance ? balance.toFixed(2) : "0.00"}</h2>
          </div>

          <div className="action-buttons">
            <Button onClick={handleDeposit}>
              <ArrowDownToLine size={18} />
              Deposit ₹100
            </Button>

            <Button onClick={handleWithdraw} variant="danger">
              <ArrowUpFromLine size={18} />
              Withdraw ₹100
            </Button>
          </div>
        </Card>

        {/* ✅ TRANSFER */}
        <Card className="transfer-card">
          <h2>Transfer Funds</h2>

          <form onSubmit={handleTransfer} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>

            <Input
              id="toId"
              label="To Account ID"
              placeholder="Enter account ID"
              value={transferData.toId}
              onChange={(e) =>
                setTransferData({ ...transferData, toId: e.target.value })
              }
              required
            />

            <Input
              id="amount"
              type="number"
              label="Amount (₹)"
              placeholder="0.00"
              value={transferData.amount}
              onChange={(e) =>
                setTransferData({ ...transferData, amount: e.target.value })
              }
              required
              min="0.01"
            />

            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
              <Button type="submit" isLoading={isTransferring}>
                {!isTransferring && <Send size={18} />}
                Send Transfer
              </Button>
            </div>

          </form>
        </Card>

      </div>
    </div>
  );
};
