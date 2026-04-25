
async function startPayment() {
    const res = await fetch("http://localhost:3000/create-payment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            amount: 1250
        })
    });

    const data = await res.json();

    // redirect user to payment page
    window.location.href = data.url;
}
function startPayment() {
    const phone = "201111330711";

    const message =
`Hi, I want to join Physique Lab coaching.

I’m ready to start and would like to pay via:
- InstaPay
- Vodafone Cash

Please send me the payment details.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

function openWhatsApp() {
    const phone = "201111330711";

    const message =
`Hi, I want to join Physique Lab coaching.

Please send me payment details for:
- InstaPay
- Vodafone Cash`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}
