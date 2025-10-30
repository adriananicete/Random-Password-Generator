# 🔐 Random Password Generator

A simple yet powerful **Random Password Generator** built with **pure JavaScript**.  
It allows users to create strong and customizable passwords using lowercase letters, uppercase letters, numbers, and symbols.

---

## 🚀 Features
✅ Choose password **length**  
✅ Include or exclude **lowercase**, **uppercase**, **numbers**, or **symbols**  
✅ Instant password generation  
✅ Beginner-friendly and lightweight (no dependencies)  

---

⚙️ Installation & Setup

Clone the repository:

git clone https://github.com/<your-username>/random-password-generator.git


Navigate to the project folder:

cd random-password-generator


Run the script:

node passwordGenerator.js

---

🧠 How It Works

Character sets (lowercase, uppercase, numbers, symbols) are defined as strings.

Based on user selections, these are concatenated into a single allowedChars pool.

The script randomly selects characters from this pool to build the password.

The generated password is displayed in the console.

💡 Example Output
Generated password: dP7#kM2!rB
Generated password: G4@pTx1sFQ

---

🛡️ Password Tips

Use at least 12–16 characters for strong passwords.

Avoid predictable patterns or dictionary words.

Store passwords in a password manager for better security.

---

🧰 Technologies Used

JavaScript (ES6+)

Node.js (for running locally)

Math.random() for randomness (can be upgraded to crypto for stronger security)

---

🤝 Contributing

Contributions are welcome!
If you’d like to improve or extend this project:

Fork the repo

Create a new branch (feature/new-feature)

Commit your changes

Submit a Pull Request