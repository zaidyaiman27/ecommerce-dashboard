import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { entities } from "./config";
import { useStore, uid } from "./store";
import Form from "./Form";

export function List({ name }) {
  const { title, fields, filter } = entities[name];
  const [items, save] = useStore(name);
  const [cart, setCart] = useStore("cart");
  const [wish, setWish] = useStore("wishlist");
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState("");
  const [f, setF] = useState("");
  const [page, setPage] = useState(1);
  const found = items.filter((i) => Object.values({ ...i, image: "" }).join(" ").toLowerCase().includes(q.toLowerCase()) && (!f || String(i[filter]) === f));
  const pages = Math.max(1, Math.ceil(found.length / 6));
  const now = Math.min(page, pages);
  const submit = (v) => { if (save(v.id ? items.map((i) => (i.id === v.id ? v : i)) : [{ ...v, id: uid() }, ...items])) setEdit(null); };
  const addCart = (id) => setCart(cart.some((c) => c.id === id) ? cart.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c)) : [...cart, { id, qty: 1 }]);

  return (
    <>
      <header><h1>{title}</h1><button onClick={() => setEdit(edit ? null : {})}>{edit ? "Close" : "Add new"}</button></header>
      {edit && <Form key={edit.id || "new"} fields={fields} initial={edit} onSave={submit} />}
      <div className="bar">
        <input aria-label="Search" placeholder="Search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        {filter && <select aria-label="Filter" value={f} onChange={(e) => { setF(e.target.value); setPage(1); }}><option value="">All</option>{[...new Set(items.map((i) => String(i[filter])))].map((o) => <option key={o}>{o}</option>)}</select>}
      </div>
      {!found.length && <p>Nothing found. Add a record or clear your search.</p>}
      <div className="grid">
        {found.slice((now - 1) * 6, now * 6).map((i) => (
          <article className="card" key={i.id}>
            {i.image && <img src={i.image} alt={i.name} />}
            <h3>{i[fields[0][0]]}</h3>
            <p>{fields.slice(1).filter((x) => x[2] !== "image").slice(0, 3).map(([n, l]) => <span key={n}>{l}: {i[n]}</span>)}</p>
            <div className="bar">
              <Link to={`/${name}/${i.id}`}>View</Link>
              <button onClick={() => { setEdit(i); scrollTo(0, 0); }}>Edit</button>
              <button className="danger" onClick={() => confirm("Delete this record?") && save(items.filter((x) => x.id !== i.id))}>Delete</button>
              {name === "products" && <>
                <button onClick={() => addCart(i.id)}>Add to cart</button>
                <button onClick={() => !wish.includes(i.id) && setWish([...wish, i.id])}>{wish.includes(i.id) ? "Wishlisted" : "Wishlist"}</button>
              </>}
            </div>
          </article>
        ))}
      </div>
      <div className="bar"><button disabled={now === 1} onClick={() => setPage(now - 1)}>Previous</button><span>Page {now} of {pages}</span><button disabled={now === pages} onClick={() => setPage(now + 1)}>Next</button></div>
    </>
  );
}

export function Detail({ name }) {
  const { id } = useParams();
  const go = useNavigate();
  const [items] = useStore(name);
  const item = items.find((i) => i.id === id);
  if (!item) return <p>Record not found.</p>;
  return (
    <div className="card">
      <button onClick={() => go(-1)}>Back</button>
      {item.image && <img src={item.image} alt={item.name} />}
      <dl>{entities[name].fields.filter((f) => f[2] !== "image").map(([n, l]) => <div key={n}><dt>{l}</dt><dd>{item[n]}</dd></div>)}</dl>
    </div>
  );
}
