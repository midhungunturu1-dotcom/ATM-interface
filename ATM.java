public class ATM {
    private final BankAccount account;

    public ATM(BankAccount account) {
        if (account == null) {
            throw new IllegalArgumentException("Bank account cannot be null.");
        }
        this.account = account;
    }

    public String deposit(double amount) {
        try {
            account.deposit(amount);
            return String.format("Deposit successful: ₹%.2f added. Current balance: ₹%.2f.", amount, account.getBalance());
        } catch (IllegalArgumentException ex) {
            return ex.getMessage();
        }
    }

    public String withdraw(double amount) {
        try {
            account.withdraw(amount);
            return String.format("Withdrawal successful: ₹%.2f withdrawn. Current balance: ₹%.2f.", amount, account.getBalance());
        } catch (IllegalArgumentException ex) {
            return ex.getMessage();
        }
    }

    public String checkBalance() {
        return String.format("Current balance: ₹%.2f.", account.getBalance());
    }

    public String reset(double initialBalance) {
        try {
            account.reset(initialBalance);
            return String.format("Account reset to ₹%.2f.", account.getBalance());
        } catch (IllegalArgumentException ex) {
            return ex.getMessage();
        }
    }
}