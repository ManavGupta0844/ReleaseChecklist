import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

const stepsList = [
	"All relevant GitHub pull requests have been merged",
	"CHANGELOG.md files have been updated",
	"All tests are passing",
	"Releases in Github created",
	"Deployed in demo",
	"Tested thoroughly in demo",
	"Deployed in production",
];

export default function Detail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [release, setRelease] = useState(null);
	const [info, setInfo] = useState("");

	useEffect(() => {
		API.get("/releases").then((res) => {
			const r = res.data.find((x) => x.id == id);
			setRelease(r);
			setInfo(r?.additionalInfo || "");
		});
	}, []);

	const toggle = async (i) => {
		const updated = [...release.steps];
		updated[i] = !updated[i];

		const res = await API.patch(`/releases/${id}/steps`, {
			steps: updated,
		});

		setRelease(res.data);
	};

	const saveInfo = async () => {
		await API.patch(`/releases/${id}`, {
			additionalInfo: info,
		});
		alert("Saved!");
	};

	if (!release) return <p>Loading...</p>;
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

			<div className="bg-white w-full max-w-4xl p-6 shadow rounded">

				{/* Top */}
				<div className="flex justify-between mb-4 gap-2 w-full">
					<button
						onClick={() => navigate("/")}
						className="text-blue-500 cursor-pointer"
					>
						All releases
					</button>

					<button
						onClick={() => handleDelete(r.id)}
						className="text-red-500"
					>
						Delete
					</button>
				</div>

				{/* Info */}
				<div className="flex gap-4 mb-6">
					<input
						value={release.name}
						disabled
						className="border p-2 w-1/2"
					/>
					<input
						value={new Date(release.date).toDateString()}
						disabled
						className="border p-2 w-1/2"
					/>
				</div>

				{/* Steps */}
				<div className="mb-6">
					{stepsList.map((step, i) => (
						<div key={i} className="flex items-center gap-2 mb-2">
							<input
								type="checkbox"
								checked={release.steps[i]}
								onChange={() => toggle(i)}
							/>
							<span>{step}</span>
						</div>
					))}
				</div>

				{/* Notes */}
				<div className="mb-4">
					<p className="mb-2 text-sm text-gray-500">
						Additional remarks / tasks
					</p>

					<textarea
						value={info}
						onChange={(e) => setInfo(e.target.value)}
						className="w-full border p-2 h-32"
						placeholder="Please enter any notes"
					/>
				</div>

				{/* Save */}
				<button
					onClick={saveInfo}
					className="bg-purple-500 text-white px-6 py-2 rounded"
				>
					Save ✓
				</button>
			</div>
		</div>
	);
}