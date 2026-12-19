import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import { entities } from "./config";
import { List, Detail } from "./Crud";
import { Auth, Register, Dashboard, Cart, Checkout, Settings } from "./Pages";
import s from "./Layout.module.css";

export default function App() {
  const [user, setUser] = useState();
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return <p className="solo">Loading…</p>;
  const guard = (page) => (user ? page : <Navigate to="/login" replace />);
  const shell = (page) => guard(
    <div className={s.shell}>
      <nav className={s.nav}>
        <strong>Shop Desk</strong>
        <NavLink to="/">Overview</NavLink>
        {Object.entries(entities).map(([k, e]) => <NavLink key={k} to={"/" + k}>{e.title}</NavLink>)}
        <NavLink to="/cart">Cart and wishlist</NavLink>
        <NavLink to="/settings">Settings</NavLink>
        <button onClick={() => signOut(auth)}>Log out</button>
      </nav>
      <main className={s.main}>{page}</main>
    </div>
  );
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Auth />} />
      <Route path="/signup" element={user ? <Navigate to="/" /> : <Auth signup />} />
      <Route path="/vendor-signup" element={<Register name="vendors" />} />
      <Route path="/buyer-signup" element={<Register name="buyers" />} />
      <Route path="/" element={shell(<Dashboard />)} />
      <Route path="/cart" element={shell(<Cart />)} />
      <Route path="/checkout" element={shell(<Checkout />)} />
      <Route path="/settings" element={shell(<Settings />)} />
      {Object.keys(entities).flatMap((k) => [
        <Route key={k} path={"/" + k} element={shell(<List key={k} name={k} />)} />,
        <Route key={k + "d"} path={`/${k}/:id`} element={shell(<Detail name={k} />)} />,
      ])}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
