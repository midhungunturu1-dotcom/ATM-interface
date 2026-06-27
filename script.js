class BankAccount {
  constructor(initialBalance) {
    this._balance = Number(initialBalance) || 0;
  }

  deposit(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
      throw new Error('Deposit amount must be a positive number.');
    }
    this._balance += amount;
    return this._balance;
  }

  withdraw(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0) {
      throw new Error('Withdrawal amount must be a positive number.');
    }
    if (amount > this._balance) {
      throw new Error('Insufficient balance for withdrawal.');
    }
    this._balance -= amount;
    return this._balance;
  }

  reset(initialBalance) {
    if (typeof initialBalance !== 'number' || Number.isNaN(initialBalance) || initialBalance < 0) {
      throw new Error('Initial balance must be a non-negative number.');
    }
    this._balance = initialBalance;
    return this._balance;
  }

  getBalance() {
    return this._balance;
  }
}

class ATM {
  constructor(bankAccount) {
    this.account = bankAccount;
  }

  deposit(amount) {
    try {
      const newBalance = this.account.deposit(amount);
      return {
        success: true,
        message: `Deposit successful: ₹${amount.toFixed(2)} added.`,
        balance: newBalance,
      };
    } catch (error) {
      return { success: false, message: error.message, balance: this.account.getBalance() };
    }
  }

  withdraw(amount) {
    try {
      const newBalance = this.account.withdraw(amount);
      return {
        success: true,
        message: `Withdrawal successful: ₹${amount.toFixed(2)} withdrawn.`,
        balance: newBalance,
      };
    } catch (error) {
      return { success: false, message: error.message, balance: this.account.getBalance() };
    }
  }

  checkBalance() {
    return {
      success: true,
      message: `Your current balance is ₹${this.account.getBalance().toFixed(2)}.`,
      balance: this.account.getBalance(),
    };
  }

  reset(initialBalance) {
    this.account.reset(Number(initialBalance) || 0);
    return `Account reset to ₹${this.account.getBalance().toFixed(2)}.`;
  }
}

const account = new BankAccount(10000);
const atm = new ATM(account);
const balanceValue = document.getElementById('balanceValue');
const amountInput = document.getElementById('amountInput');
const statusMessage = document.getElementById('statusMessage');
const historyList = document.getElementById('historyList');
const historyCount = document.getElementById('historyCount');

const state = {
  transactions: [],
};

function formatCurrency(value) {
  return `₹${Number(value).toFixed(2)}`;
}

function formatTimestamp(date) {
  return date.toLocaleString('en-IN', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function renderBalance() {
  balanceValue.textContent = formatCurrency(atm.checkBalance().balance);
}

function updateHistory() {
  historyList.innerHTML = '';
  state.transactions.slice().reverse().forEach((entry) => {
    const item = document.createElement('li');
    item.className = 'history-item';
    item.innerHTML = `
      <strong>${entry.type}</strong>
      <span>${entry.message}</span>
      <span>${entry.timestamp}</span>
    `;
    historyList.appendChild(item);
  });
  historyCount.textContent = `${state.transactions.length} item${state.transactions.length === 1 ? '' : 's'}`;
}

function showStatus(message, statusType) {
  statusMessage.textContent = message;
  statusMessage.style.color = statusType === 'success' ? '#63e6b4' : statusType === 'error' ? '#ff8b8b' : '#f3f7ff';
}

function validateAmount(value) {
  if (value.trim() === '') {
    return { valid: false, error: 'Please enter an amount.' };
  }
  const amount = Number(value.replace(/,/g, ''));
  if (Number.isNaN(amount) || !Number.isFinite(amount)) {
    return { valid: false, error: 'The amount must be a valid number.' };
  }
  if (amount <= 0) {
    return { valid: false, error: 'The amount must be greater than zero.' };
  }
  return { valid: true, amount };
}

function pushTransaction(type, message) {
  state.transactions.push({
    type,
    message,
    timestamp: formatTimestamp(new Date()),
  });
  updateHistory();
}

function handleDeposit() {
  const inputValue = amountInput.value;
  const validation = validateAmount(inputValue);
  if (!validation.valid) {
    showStatus(validation.error, 'error');
    pushTransaction('Deposit Failed', validation.error);
    return;
  }

  const result = atm.deposit(validation.amount);
  showStatus(result.message, result.success ? 'success' : 'error');
  pushTransaction(result.success ? 'Deposit' : 'Deposit Failed', result.message);
  renderBalance();
}

function handleWithdraw() {
  const inputValue = amountInput.value;
  const validation = validateAmount(inputValue);
  if (!validation.valid) {
    showStatus(validation.error, 'error');
    pushTransaction('Withdrawal Failed', validation.error);
    return;
  }

  const result = atm.withdraw(validation.amount);
  showStatus(result.message, result.success ? 'success' : 'error');
  pushTransaction(result.success ? 'Withdrawal' : 'Withdrawal Failed', result.message);
  renderBalance();
}

function handleCheckBalance() {
  const result = atm.checkBalance();
  showStatus(result.message, 'success');
  pushTransaction('Balance Check', result.message);
  renderBalance();
}

function handleReset() {
  const result = atm.reset(10000);
  state.transactions = [];
  renderBalance();
  updateHistory();
  showStatus(result, 'success');
  pushTransaction('Account Reset', result);
  amountInput.value = '';
}

function attachEvents() {
  document.getElementById('depositBtn').addEventListener('click', handleDeposit);
  document.getElementById('withdrawBtn').addEventListener('click', handleWithdraw);
  document.getElementById('checkBalanceBtn').addEventListener('click', handleCheckBalance);
  document.getElementById('resetBtn').addEventListener('click', handleReset);
  amountInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      handleDeposit();
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  attachEvents();
  renderBalance();
  updateHistory();
});
