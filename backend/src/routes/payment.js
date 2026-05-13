import express from "express";
import { initiateStkPush } from "../services/mpesa.js";
import { pool } from "../db.js";

const router = express.Router();

/* Trigger an STK push to the customer's phone */
router.post("/stk", async (req, res) => {
  const { phone, orderId, amount } = req.body;

  if (!phone || !amount) {
    return res.status(400).json({ error: "phone and amount are required" });
  }

  try {
    /* Save the order to the database before sending the STK push */
    const orderResult = await pool.query(
      `INSERT INTO orders (phone_number, amount, status)
       VALUES ($1, $2, 'PENDING')
       RETURNING id`,
      [phone, amount]
    );

    const dbOrderId = orderResult.rows[0].id;

    const stkResponse = await initiateStkPush({
      phone,
      amount,
      accountReference: dbOrderId,
      transactionDesc: "Blossom Books purchase",
    });

    return res.json({
      message: "STK push sent",
      orderId: dbOrderId,
      stkResponse,
    });
  } catch (err) {
    console.error("STK push error:", err?.response?.data || err.message);
    return res.status(500).json({ error: "Payment request failed" });
  }
});

/* Safaricom calls this URL after the customer approves or cancels payment */
router.post("/callback", async (req, res) => {
  const body = req.body?.Body?.stkCallback;

  if (!body) {
    return res.status(400).json({ error: "Invalid callback payload" });
  }

  const checkoutRequestId = body.CheckoutRequestID;
  const resultCode = body.ResultCode;

  try {
    if (resultCode === 0) {
      /* Payment was successful so update order status to PAID */
      const metadata = body.CallbackMetadata?.Item || [];
      const mpesaCode = metadata.find((i) => i.Name === "MpesaReceiptNumber")?.Value;

      await pool.query(
        `UPDATE orders
         SET status = 'PAID', mpesa_checkout_id = $1
         WHERE mpesa_checkout_id = $2`,
        [mpesaCode, checkoutRequestId]
      );
    } else {
      /* Payment was cancelled or failed */
      await pool.query(
        `UPDATE orders SET status = 'FAILED' WHERE mpesa_checkout_id = $1`,
        [checkoutRequestId]
      );
    }
  } catch (err) {
    console.error("Callback processing error:", err.message);
  }

  /* Always respond 200 so Safaricom knows we received the callback */
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

/* Check the status of an order by ID */
router.get("/status/:orderId", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, status, amount, created_at FROM orders WHERE id = $1",
      [req.params.orderId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Failed to fetch order status:", err.message);
    res.status(500).json({ error: "Failed to fetch order status" });
  }
});

export default router;
