import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [session, setSession] = useState(null);
  const [meldingen, setMeldingen] = useState([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const load = async () => {
    const { data } = await supabase.from("meldingen").select("*");
    setMeldingen(data || []);
  };

  useEffect(() => {
    if (session) load();
  }, [session]);

  const login = async () => {
    const email = prompt("Email");
    const password = prompt("Wachtwoord");

    await supabase.auth.signInWithPassword({ email, password });
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const addMelding = async () => {
    await supabase.from("meldingen").insert({
      type: "Brand",
      locatie: "Test locatie",
      status: "Nieuw",
      lat: 52.1,
      lng: 5.1
    });
    load();
  };

  if (!session) {
    return (
      <div style={{ padding: 40 }}>
        <h1>🚨 GMS</h1>
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🚨 Meldkamer</h1>

      <button onClick={logout}>Logout</button>
      <button onClick={addMelding}>Test melding</button>

      <h3>Meldingen</h3>

      {meldingen.map(m => (
        <div key={m.id}>
          {m.type} - {m.locatie} - {m.status}
        </div>
      ))}
    </div>
  );
}