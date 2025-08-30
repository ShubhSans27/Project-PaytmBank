const express = require('express');
const { authMiddleware } = require('../middleware');
const { Account } = require('../db');
const { default: mongoose } = require('mongoose');

const router = express.Router();

// Balance Route
router.get("/balance", authMiddleware, async (req, res) => {
    try {
        const account = await Account.findOne({ userId: req.userId });
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }
        res.json({ balance: account.balance });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
});

// Transfer Route
router.post("/transfer", authMiddleware, async (req, res) => {
    const session = await mongoose.startSession();
    try {
        session.startTransaction();

        const { amount, to } = req.body;
        console.log("Transfer Request Body:", req.body);
        console.log("Authenticated User ID:", req.userId);

        if (typeof amount !== 'number' || amount <= 0) {
            console.warn("Invalid amount:", amount);
            await session.abortTransaction();
            return res.status(400).json({ message: "Invalid amount" });
        }

        const fromAccount = await Account.findOne({ userId: req.userId }).session(session);
        console.log("From Account:", fromAccount);

        if (!fromAccount || fromAccount.balance < amount) {
            console.warn("Insufficient balance or account not found");
            await session.abortTransaction();
            return res.status(400).json({ message: "Insufficient balance" });
        }

        const toAccount = await Account.findOne({ userId: to }).session(session);
        console.log("To Account:", toAccount);

        if (!toAccount) {
            console.warn("Recipient account not found");
            await session.abortTransaction();
            return res.status(400).json({ message: "Recipient account not found" });
        }

        console.log(`Transferring ₹${amount} from ${req.userId} to ${to}`);
        await Account.updateOne({ userId: req.userId }, { $inc: { balance: -amount } }).session(session);
        await Account.updateOne({ userId: to }, { $inc: { balance: amount } }).session(session);

        await session.commitTransaction();
        console.log("Transaction committed");
        res.json({ message: "Transfer successful" });

    } catch (error) {
        console.error("Transfer failed:", error.message);
        await session.abortTransaction();
        res.status(500).json({ message: "Transfer failed", error: error.message });
    } finally {
        session.endSession();
    }
});


module.exports = router;






// // backend/routes/account.js
// const express = require('express');
// const { authMiddleware } = require('../middleware');
// const { Account } = require('../db');
// const { default: mongoose } = require('mongoose');

// const router = express.Router();

// router.get("/balance", authMiddleware, async (req, res) => {
//     const account = await Account.findOne({
//         userId: req.userId
//     });
//     res.json({
//         balance: account.balance
//     })
// });

// router.post("/transfer", authMiddleware, async (req, res) => {
//     console.log("inside /transfer");
//     const session = await mongoose.startSession();

//     session.startTransaction();
//     const { amount, to } = req.body;
//     console.log("inside /transfer");
//     // Fetch the accounts within the transaction
//     const account = await Account.findOne({ userId: req.userId }).session(session);
//     if (!account || account.balance < amount) {
//         await session.abortTransaction();
//         return res.status(400).json({
//             message: "Insufficient balance"
//         });
//     }

//     const toAccount = await Account.findOne({ userId: to }).session(session);

//     if (!toAccount) {
//         await session.abortTransaction();
//         return res.status(400).json({
//             message: "Invalid account"
//         });
//     }

//     // Perform the transfer
//     await Account.updateOne({ userId: req.userId }, { $inc: { balance: -amount } }).session(session);
//     await Account.updateOne({ userId: to }, { $inc: { balance: amount } }).session(session);

//     // Commit the transaction
//     await session.commitTransaction();
//     res.json({
//         message: "Transfer successful"
//     });
// });

// module.exports = router;

