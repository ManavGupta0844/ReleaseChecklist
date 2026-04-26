import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Create() {
	const [name, setName] = useState("");
	const [date, setDate] = useState("");
	const navigate = useNavigate();

	const handleSubmit = async () => {
		await API.post("/releases", { name, date });
		navigate("/");
	};

	return (
		<div className="p-6">
			<h1>Create a release</h1>
			<input placeholder="Name" onChange={(e) => setName(e.target.value)} />
			<input type="date" onChange={(e) => setDate(e.target.value)} />
			<button onClick={handleSubmit}>Create</button>
		</div>
	);
}