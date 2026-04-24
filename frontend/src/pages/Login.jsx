
import API from "../services/api";
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Lock, LogIn } from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();   // prevent page reload
    setIsLoading(true);

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // store token
      localStorage.setItem("token", res.data);

      alert("Login successful");

      // redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="login-container animate-fade-in">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex',
            padding: '1rem',
            background: 'rgba(249, 115, 22, 0.15)',
            borderRadius: '50%',
            marginBottom: '1rem'
          }}>
            <Lock size={32} color="var(--primary-color)" />
          </div>
          <h1>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Securely login to your account
          </p>
        </div>

        <Card>
          <form onSubmit={handleLogin}>
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div style={{ marginTop: '2rem' }}>
              <Button type="submit" fullWidth isLoading={isLoading}>
                {!isLoading && <LogIn size={18} />}
                {isLoading ? "Logging in..." : "Log In"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

