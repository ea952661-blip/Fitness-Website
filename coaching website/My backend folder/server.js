const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const PAYMOB_API_KEY = "YOUR_API_KEY";
const INTEGRATION_ID = "YOUR_INTEGRATION_ID";
const IFRAME_ID = "YOUR_IFRAME_ID";

// 1. Get auth token
async function getAuthToken() {
    const res = await axios.post(
        "https://accept.paymob.com/api/auth/tokens",
        {
            api_key: PAYMOB_API_KEY
        }
    );
    return res.data.token;
}

// 2. Create order
async function createOrder(token, amount) {
    const res = await axios.post(
        "https://accept.paymob.com/api/ecommerce/orders",
        {
            auth_token: token,
            delivery_needed: false,
            amount_cents: amount * 100,
            currency: "EGP",
            items: []
        }
    );
    return res.data.id;
}

// 3. Payment key
async function getPaymentKey(token, orderId, amount) {
    const res = await axios.post(
        "https://accept.paymob.com/api/acceptance/payment_keys",
        {
            auth_token: token,
            amount_cents: amount * 100,
            expiration: 3600,
            order_id: orderId,
            billing_data: {
                first_name: "Client",
                last_name: "User",
                email: "test@test.com",
                phone_number: "0000000000",
                country: "EG"
            },
            currency: "EGP",
            integration_id: INTEGRATION_ID
        }
    );

    return res.data.token;
}

// 4. Main payment route
app.post("/create-payment", async (req, res) => {
    const { amount } = req.body;

    try {
        const token = await getAuthToken();
        const order = await createOrder(token, amount);
        const paymentToken = await getPaymentKey(token, order, amount);

        const url = `https://accept.paymob.com/api/acceptance/iframes/${IFRAME_ID}?payment_token=${paymentToken}`;

        res.json({ url });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Payment failed" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});