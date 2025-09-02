'use client';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import React from "react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'your-publishable-key');

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!stripe || !elements) return;

        // Example: Confirm payment (requires server-side integration)
        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: 'http://localhost:3004/payment-success',
            },
        });

        if (error) {
            console.error(error.message);
        } else {
            console.log('Payment succeeded!');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <CardElement className="w-full p-2 border rounded" />
            <button
                type="submit"
                disabled={!stripe}
                className="w-full bg-primary text-white p-2 rounded hover:bg-opacity-90 transition"
            >
                Pay Now
            </button>
        </form>
    );
};

export default function Payment() {
    return (
        <Elements stripe={stripePromise}>
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-center">Payment</h2>
                <p>Pay $44.99/month.</p>
                <CheckoutForm />
            </div>
        </Elements>
    );
}