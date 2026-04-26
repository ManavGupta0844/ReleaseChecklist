import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Home() {
	const [releases, setReleases] = useState([]);
	const navigate = useNavigate();

	const getStatus = (steps) => {
		const done = steps.filter(Boolean).length;
		if (done === 0) return "planned";
		if (done === steps.length) return "done";
		return "ongoing";
	};

	useEffect(() => {
		API.get("/releases").then((res) => setReleases(res.data));
	}, []);

	const handleDelete = async (id) => {
		try {
			await API.delete(`/releases/${id}`);

			// remove from UI instantly (no reload needed)
			setReleases((prev) => prev.filter((r) => r.id !== id));
		} catch (err) {
			console.error(err);
			alert("Failed to delete");
		}
	};

	return (
		<div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">

			{/* Header */}
			<h1 className="text-3xl font-bold mb-2">ReleaseCheck</h1>
			<p className="text-gray-500 mb-6">Your all-in-one release checklist tool</p>

			{/* Card */}
			<div className="bg-white w-full max-w-4xl p-6 shadow rounded">

				{/* Top bar */}
				<div className="flex justify-between items-center mb-4">
					<button
						onClick={() => navigate("/create")}
						className="bg-purple-500 text-white px-4 py-2 rounded"
					>
						New release
					</button>
				</div>

				{/* Table */}
			{releases.length>0 ?<table className="w-full border">
					<thead>
						<tr className="bg-gray-200 text-left">
							<th className="p-2 border">Release</th>
							<th className="p-2 border">Date</th>
							<th className="p-2 border">Status</th>
							<th className="p-2 border"></th>
							<th className="p-2 border"></th>
						</tr>
					</thead>

					<tbody>
						{ releases.map((r) => (
							<tr key={r.id} className="border">
								<td className="p-2 border">{r.name}</td>
								<td className="p-2 border">
									{new Date(r.date).toDateString()}
								</td>
								<td className="p-2 border capitalize">
									{getStatus(r.steps)}
								</td>

								<td className="p-2 border">
									<button
										onClick={() => navigate(`/release/${r.id}`)}
										className="text-blue-500"
									>
										View
									</button>
								</td>

								<td className="p-2 border">
									<button
										onClick={() => handleDelete(r.id)}
										className="text-red-500"
									>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>: <p className="p-4">No Past Data </p>}

			</div>
		</div>
	);
}