import * as WebBrowser from 'expo-web-browser';
import { supabase } from '~/lib/supabase';
// Import your Supabase client

export const buyPremium = async (fullname: string) => {
  try {
    // Get current session
    const { data: { session } } = await supabase.auth.getSession();
     
    const email=session?.user.email
  
    
    if (!session) {
      throw new Error("User not authenticated");
    }

    const res = await fetch("https://bklxckabkospcnssoaix.supabase.co/functions/v1/create-chargily-invoice", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${session.access_token}` // Add this line
      },
      body: JSON.stringify({
        client_email: email,
        client_name: fullname,
        amount: 1000,
        invoice_number: `INV-${Date.now()}`,
        back_url: "com.ucef70.djaghloul://shop"
      })
    });
        const data = await res.json();

    if (!res.ok) {
      throw new Error(`Chargily API failed: ${res.status} - ${JSON.stringify(data)}`);
    }

    const { checkout_url } = data;
    await WebBrowser.openBrowserAsync(checkout_url);

  } catch (err) {
    console.error("Buy premium failed:", err);
  }

}

    

