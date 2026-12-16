import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
const PaymentButton = ({onSuccess , amount , onError}) => {
  return (
    <PayPalScriptProvider option={{ "client-id": "test" }}>
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{ amount: { value: amount } }],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then(onSuccess);
        }}
        onError={onError}
      />
    </PayPalScriptProvider>
  );
};

export default PaymentButton;
