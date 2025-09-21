import {useEffect, useState} from "react";
import axios from "axios";

export default function Invoices(){
  const [invoices,setInvoices]=useState([]);
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_URL + "/api/invoices")
      .then(r=>setInvoices(r.data))
      .catch(()=>setInvoices([]));
  },[]);
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Invoices</h1>
      {invoices.length===0 ? <p>Nuk u gjet asnjë invoice.</p> :
        invoices.map(inv=>(
          <div key={inv.id} className="p-4 border rounded mb-2">
            Invoice #{inv.id} - {inv.total}€
          </div>
        ))
      }
    </div>
  );
}
