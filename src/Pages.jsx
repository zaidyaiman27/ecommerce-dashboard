import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile } from "firebase/auth";
import { auth } from "./firebase";
import { entities } from "./config";
import { read, write, uid, useStore } from "./store";
import Form from "./Form";

export function Auth({ signup }) {
  const [f, setF] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(f.email) || f.password.length < 6) return setMsg("Enter a valid email and a password of 6+ characters.");
    try { await (signup ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, f.email, f.password); }
    catch (er) { setMsg("Could not continue: " + er.code); }
  };
  return (
    <main className="solo">
      <h1>Shop Desk</h1>
      <form className="card form" onSubmit={submit} noValidate>
        {["email", "password"].map((n) => <label key={n}>{n === "email" ? "Email" : "Password"}<input type={n} value={f[n]} onChange={(e) => setF({ ...f, [n]: e.target.value })} /></label>)}
        {msg && <small role="alert">{msg}</small>}
        <button>{signup ? "Sign up" : "Log in"}</button>
      </form>
      <p><Link to={signup ? "/login" : "/signup"}>{signup ? "Log in instead" : "Create account"}</Link></p>
      <p><Link to="/vendor-signup">Vendor signup</Link> | <Link to="/buyer-signup">Buyer signup</Link></p>
    </main>
  );
}

export function Register({ name }) {
  const [done, setDone] = useState(false);
  const save = (v) => { write(name, [{ ...v, id: uid() }, ...read(name)]); setDone(true); };
  return (
    <main className="solo">
      <h1>{name === "vendors" ? "Vendor" : "Buyer"} signup</h1>
      {done ? <p>Your details are saved.</p> : <Form fields={entities[name].fields} onSave={save} label="Sign up" />}
      <Link to="/">Go to dashboard</Link>
    </main>
  );
}

export function Dashboard() {
  const sales = read("payments").filter((p) => p.status === "Paid").reduce((s, p) => s + Number(p.amount), 0);
  return (
    <>
      <h1>Overview</h1>
      <div className="grid">
        <article className="card"><h2>Rs {sales.toLocaleString()}</h2>Paid sales</article>
        {["orders", "products", "vendors", "buyers"].map((k) => <Link className="card" to={"/" + k} key={k}><h2>{read(k).length}</h2>{entities[k].title}</Link>)}
      </div>
    </>
  );
}

export function Cart() {
  const [cart, setCart] = useStore("cart");
  const [wish, setWish] = useStore("wishlist");
  const products = read("products");
  const find = (id) => products.find((p) => p.id === id);
  const qty = (id, d) => setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty + d } : c)).filter((c) => c.qty > 0));
  return (
    <>
      <h1>Cart</h1>
      {cart.filter((c) => find(c.id)).map((c) => <div className="card bar" key={c.id}><b>{find(c.id).name}</b><span>Rs {find(c.id).price * c.qty}</span><button onClick={() => qty(c.id, -1)}>−</button>{c.qty}<button onClick={() => qty(c.id, 1)}>+</button></div>)}
      {cart.length ? <Link to="/checkout">Checkout</Link> : <p>Your cart is empty. <Link to="/products">Browse products</Link></p>}
      <h2>Wishlist</h2>
      {wish.filter(find).map((id) => <div className="card bar" key={id}><b>{find(id).name}</b><button onClick={() => setWish(wish.filter((x) => x !== id))}>Remove</button></div>)}
    </>
  );
}

export function Checkout() {
  const go = useNavigate();
  const [cart] = useStore("cart");
  const products = read("products");
  const lines = cart.map((c) => ({ ...products.find((p) => p.id === c.id), qty: c.qty })).filter((l) => l.name);
  const sub = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const place = (v) => {
    const short = lines.find((l) => l.qty > Number(l.stock));
    if (short) return alert(`Only ${short.stock} of ${short.name} in stock.`);
    const total = sub + Number(read("shipping").find((s) => s.name === v.shipping).charge);
    write("orders", [{ id: uid(), buyer: v.buyer, shipping: v.shipping, total, status: "Pending", items: lines.map((l) => `${l.name} x ${l.qty}`).join(", ") }, ...read("orders")]);
    write("payments", [{ id: uid(), buyer: v.buyer, amount: total, method: v.method, status: "Pending" }, ...read("payments")]);
    write("products", products.map((p) => { const l = lines.find((x) => x.id === p.id); return l ? { ...p, stock: p.stock - l.qty } : p; }));
    write("cart", []); go("/orders");
  };
  if (!lines.length) return <p>Your cart is empty.</p>;
  return (
    <>
      <h1>Checkout</h1>
      <p>Subtotal: Rs {sub}. Shipping is added when you place the order.</p>
      <Form fields={[["buyer", "Buyer", "select", "buyers"], ["shipping", "Shipping", "select", "shipping"], entities.payments.fields[2]]} onSave={place} label="Place order" />
    </>
  );
}

export function Settings() {
  const user = auth.currentUser;
  const [msg, setMsg] = useState("");
  const run = (p, ok) => p.then(() => setMsg(ok)).catch((e) => setMsg(e.code));
  return (
    <>
      <h1>Settings and profile</h1>
      <p>{user.email}</p>
      <Form fields={[["name", "Display name"]]} initial={{ name: user.displayName || "" }} onSave={(v) => run(updateProfile(user, { displayName: v.name }), "Profile saved")} />
      <button onClick={() => run(sendPasswordResetEmail(auth, user.email), "Reset email sent")}>Reset password</button>
      <p role="status">{msg}</p>
    </>
  );
}
