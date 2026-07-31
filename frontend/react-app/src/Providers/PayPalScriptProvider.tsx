import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import api from "../api/axios";

<PayPalScriptProvider options={{ "clientId": "YOUR_CLIENT_ID" }}>
  <PayPalButtons
    createOrder={async () => {
      const res = await api.post("/payments/create-paypal-order");
      return res.data.orderId;
    }}
    onApprove={async (data) => {
    await api.post(
      `/paypal/capture/${data.orderID}`
    );
  }}
  />
</PayPalScriptProvider>