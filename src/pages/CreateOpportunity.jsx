import { useState } from "react";
import api from "../lib/api";

export default function CreateOpportunity(){
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "internship",
    location: "Casablanca",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try{
      await api.post("/opportunities", form);
      alert("Created ✅");
      window.location.href = "/";
    }catch(e){
      setErr(e.response?.data?.message || "Error");
    }finally{
      setLoading(false);
    }
  };

  const input = { display:"block", width:"100%", margin:"8px 0", padding:"8px" };

  return (
    <form onSubmit={submit} style={{ maxWidth:520, margin:"40px auto" }}>
      <h2>Create Opportunity</h2>
      {err && <p style={{ color:"crimson" }}>{err}</p>}

      <input name="title" placeholder="Title" value={form.title} onChange={onChange} style={input} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} style={input} required />
      <select name="type" value={form.type} onChange={onChange} style={input}>
        <option value="internship">Internship</option>
        <option value="job">Job</option>
        <option value="volunteering">Volunteering</option>
        <option value="scholarship">Scholarship</option>
      </select>
      <input name="location" placeholder="Location" value={form.location} onChange={onChange} style={input} />

      <button disabled={loading}>{loading ? "Saving..." : "Create"}</button>
    </form>
  );
}
