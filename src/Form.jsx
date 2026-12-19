import { useState } from "react";
import { read } from "./store";

function check(fields, v) {
  const err = {};
  for (const [n, label, type] of fields) {
    const x = String(v[n] ?? "").trim();
    if (!x) { if (type !== "image") err[n] = `Enter ${label.toLowerCase()}`; }
    else if (type === "email" && !/^\S+@\S+\.\S+$/.test(x)) err[n] = "Enter a valid email";
    else if (type === "tel" && !/^\+?\d{10,13}$/.test(x)) err[n] = "Use 10 to 13 digits";
    else if (type === "number" && !(Number(x) >= 0)) err[n] = "Use 0 or more";
    if (n === "rating" && x && !(x >= 1 && x <= 5)) err[n] = "Rating is 1 to 5";
  }
  return err;
}

export default function Form({ fields, initial = {}, onSave, label = "Save" }) {
  const [v, setV] = useState(initial);
  const [err, setErr] = useState({});
  const put = (n, x) => setV((o) => ({ ...o, [n]: x }));
  const file = (n, f) => {
    if (!f) return;
    if (f.size > 300000) return setErr({ [n]: "Choose an image under 300 KB" });
    const r = new FileReader(); r.onload = () => put(n, r.result); r.readAsDataURL(f);
  };
  const submit = (e) => {
    e.preventDefault();
    const found = check(fields, v); setErr(found);
    if (!Object.keys(found).length) onSave(v);
  };
  return (
    <form className="card form" onSubmit={submit} noValidate>
      {fields.map(([n, text, type = "text", opts]) => {
        const p = { value: v[n] ?? "", onChange: (e) => put(n, e.target.value) };
        const list = typeof opts === "string" ? read(opts).map((o) => o.name) : opts;
        return (
          <label key={n}>{text}
            {type === "select" ? <select {...p}><option value="">Select</option>{list.map((o) => <option key={o}>{o}</option>)}</select>
              : type === "textarea" ? <textarea {...p} />
              : type === "image" ? <input type="file" accept="image/*" onChange={(e) => file(n, e.target.files[0])} />
              : <input type={type} {...p} />}
            {err[n] && <small role="alert">{err[n]}</small>}
          </label>
        );
      })}
      <button>{label}</button>
    </form>
  );
}
