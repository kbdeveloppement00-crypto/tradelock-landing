import ButtonLogout from "@/components/ButtonLogout";
import ButtonCheckout from "@/components/ButtonCheckout";
import ButtonPortal from "@/components/ButtonPortal";
import { auth } from "@/auth";
import connectMongo from "@/libs/mongoose";
import User from "@/models/User";

async function getUser() {
	const session = await auth();
	await connectMongo();
	return await User.findById(session.user.id);
}

export default async function Dashboard() {
	const user = await getUser();

	return (
		<main className="bg-base-200 min-h-screen">
			{/* HEADER */}
			<section className="bg-base-100">
				<div className="max-w-5xl mx-auto px-5 py-3 flex justify-between">
					{user.hasAccess ? <ButtonPortal /> : <ButtonCheckout />}
					<ButtonLogout />
				</div>
			</section>

			{/* MAIN CONTENT */}
			<section className="max-w-5xl mx-auto px-5 py-12">
				{user.hasAccess ? (
					<div>
						<h1 className="font-extrabold text-2xl mb-4">
							Welcome, {user.name || user.email}
						</h1>
						{/* Your app content goes here */}
						<p className="opacity-70">You have access. Build your features here.</p>
					</div>
				) : (
					<div className="text-center py-20">
						<h1 className="font-extrabold text-2xl mb-4">
							Subscribe to get access
						</h1>
						<p className="opacity-70 mb-8">
							Unlock all features with a subscription.
						</p>
						<ButtonCheckout />
					</div>
				)}
			</section>
		</main>
	);
}
