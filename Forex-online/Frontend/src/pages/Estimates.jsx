import {useState} from "react";
export default function Estimates(){
  const [msg] = useState("Estimates module - në ndërtim. Mund të shtosh estimate nga backend.");
  return <div><h1 className="text-xl font-bold mb-4">Estimates</h1><p>{msg}</p></div>;
}
