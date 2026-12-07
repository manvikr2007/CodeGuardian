export const SAMPLE_CODE = `import hashlib
import subprocess

PASSWORD = "admin123"


def calculate_discount(price, customer_type, years):
    if customer_type == "gold":
        if years > 5:
            return price * 0.7
        return price * 0.8
    elif customer_type == "silver":
        for _ in range(years):
            if price > 100:
                price -= 5
        return price
    return price


def run_command(user_input):
    """Run a shell command (unsafe on purpose)."""
    return subprocess.call(user_input, shell=True)


def evaluate(expression):
    return eval(expression)


def hash_password(password):
    return hashlib.md5(password.encode()).hexdigest()


class UserManager:
    def __init__(self):
        self.users = []

    def add_user(self, name):
        if name not in self.users:
            self.users.append(name)
`;