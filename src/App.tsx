import { useState, useMemo, useCallback } from 'react';
import { items } from './data/items';
import type { Item } from './data/items';
import './App.css';

const TOTAL_FORTUNE = 200_000_000_000; // $200 billion

function formatMoney(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(n % 1_000_000_000 === 0 ? 0 : 1)}B`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  return `$${n.toLocaleString()}`;
}

function formatPrice(n: number): string {
  return '$' + n.toLocaleString();
}

function ItemCard({ item, qty, remaining, onBuy, onSell }: {
  item: Item;
  qty: number;
  remaining: number;
  onBuy: (id: string) => void;
  onSell: (id: string) => void;
}) {
  const canBuy = remaining >= item.price && (!item.maxQty || qty < item.maxQty);

  return (
    <div className={`item-card ${qty > 0 ? 'owned' : ''}`}>
      <div className="item-emoji">{item.emoji}</div>
      <div className="item-name">{item.name}</div>
      <div className="item-price">{formatPrice(item.price)}</div>
      <div className="item-desc">{item.description}</div>
      <div className="item-controls">
        <button className="btn sell" onClick={() => onSell(item.id)} disabled={qty === 0}>−</button>
        <span className="item-qty">{qty}</span>
        <button className="btn buy" onClick={() => onBuy(item.id)} disabled={!canBuy}>+</button>
      </div>
    </div>
  );
}

function ReceiptModal({ cart, onClose }: { cart: Record<string, number>; onClose: () => void }) {
  const spent = useMemo(() => {
    return items.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0);
  }, [cart]);

  const purchasedItems = items.filter(i => (cart[i.id] || 0) > 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal receipt-modal" onClick={e => e.stopPropagation()}>
        <h2>🧾 Your Receipt</h2>
        <div className="receipt-items">
          {purchasedItems.map(item => (
            <div key={item.id} className="receipt-row">
              <span>{item.emoji} {item.name} × {cart[item.id]}</span>
              <span>{formatPrice(item.price * cart[item.id]!)}</span>
            </div>
          ))}
        </div>
        <div className="receipt-total">
          <span>TOTAL SPENT</span>
          <span>{formatPrice(spent)}</span>
        </div>
        <div className="receipt-remaining">
          {TOTAL_FORTUNE - spent > 0
            ? `You still have ${formatMoney(TOTAL_FORTUNE - spent)} left. Turns out spending $200B is hard.`
            : `🎉 You spent it all! Impressive.`}
        </div>
        <div className="receipt-footer">
          <button className="btn-share" onClick={() => {
            const text = `I tried to spend $200 billion and ${
              TOTAL_FORTUNE - spent > 0
                ? `still had ${formatMoney(TOTAL_FORTUNE - spent)} left`
                : 'actually spent it all'
            }! 🤯\n\nI bought:\n${purchasedItems.map(i => `${i.emoji} ${cart[i.id]}× ${i.name}`).join('\n')}\n\nTry it: ${window.location.href}`;
            navigator.clipboard.writeText(text);
            alert('Copied to clipboard!');
          }}>📋 Copy & Share</button>
          <button className="btn-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

const categories = ['Everyday', 'Transport', 'Real Estate', 'Wild'];

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showReceipt, setShowReceipt] = useState(false);

  const spent = useMemo(() => {
    return items.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0);
  }, [cart]);

  const remaining = TOTAL_FORTUNE - spent;
  const pct = (spent / TOTAL_FORTUNE) * 100;

  const buy = useCallback((id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const sell = useCallback((id: string) => {
    setCart(prev => {
      const cur = prev[id] || 0;
      if (cur <= 0) return prev;
      return { ...prev, [id]: cur - 1 };
    });
  }, []);

  const reset = () => setCart({});

  return (
    <div className="app">
      <header className="header">
        <h1>💸 Spend the Fortune</h1>
        <p className="subtitle">You have <strong>$200,000,000,000</strong>. Try to spend it all.</p>
      </header>

      <div className="fortune-bar-container">
        <div className="fortune-bar">
          <div className="fortune-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="fortune-stats">
          <span className="stat-spent">Spent: <strong>{formatMoney(spent)}</strong></span>
          <span className="stat-remaining">Remaining: <strong>{formatMoney(remaining)}</strong></span>
        </div>
      </div>

      <div className="actions-bar">
        <button className="btn-receipt" onClick={() => setShowReceipt(true)} disabled={spent === 0}>🧾 Receipt</button>
        <button className="btn-reset" onClick={reset} disabled={spent === 0}>🔄 Reset</button>
      </div>

      {categories.map(cat => (
        <section key={cat} className="category">
          <h2 className="category-title">{cat}</h2>
          <div className="items-grid">
            {items.filter(i => i.category === cat).map(item => (
              <ItemCard
                key={item.id}
                item={item}
                qty={cart[item.id] || 0}
                remaining={remaining}
                onBuy={buy}
                onSell={sell}
              />
            ))}
          </div>
        </section>
      ))}

      <footer className="footer">
        <p>Inspired by <a href="https://neal.fun" target="_blank" rel="noopener">neal.fun</a>. Prices are approximate.</p>
      </footer>

      {showReceipt && <ReceiptModal cart={cart} onClose={() => setShowReceipt(false)} />}
    </div>
  );
}
