import Image from "next/image";
import { Search, ShoppingCart } from "lucide-react";

import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const trending = [
	"/images/t1.png",
	"/images/t2.png",
	"/images/t3.png",
	"/images/t4.png",
	"/images/t5.png",
];

export default function Home() {
	return (
		<main>
			{/* HEADER */}

			<header className="bg-white">
				<div className="container-custom h-20 flex items-center justify-between">
					<div className="flex items-center gap-3">
						<Image src="/images/logo.png" alt="" width={170} height={50} />
					</div>

					<nav className="flex gap-10 text-sm font-medium">
						<a href="#">Shop</a>
						<a href="#">Blog</a>
						<a href="#">Events</a>
					</nav>

					<div className="flex gap-4">
						<Search size={18} />
						<ShoppingCart size={18} />
					</div>
				</div>

				<div className="bg-[#f04b3c] text-white text-xs h-10 flex items-center justify-center">
					TRENDING: 5 Tips For Owning Dog Parks In The GTA
				</div>
			</header>

			{/* HERO */}

			<section className="container-custom mt-10">
				<div className="grid grid-cols-[2fr_1fr_1fr] gap-6">
					<HeroCard
						image="/images/hero1.png"
						title="Would You Fake An Illness To Get A Service Dog?"
					/>

					<HeroCard
						image="/images/hero2.png"
						title="How CannaCanine Uses Hemp CBD To Help Dogs"
					/>

					<HeroCard
						image="/images/hero3.png"
						title="What Is The Deal With Dog Parks?"
					/>
				</div>
			</section>

			{/* TRENDING */}

			<section className="container-custom mt-16 text-center">
				<div className="w-12 h-[2px] bg-black mx-auto mb-5" />

				<h2 className="text-3xl font-bold">Trending Posts</h2>

				<div className="flex justify-center gap-10 mt-10">
					{trending.map((img, i) => (
						<div key={i}>
							<Image
								src={img}
								alt=""
								width={90}
								height={90}
								className="rounded-full object-cover w-[90px] h-[90px]"
							/>

							<p className="text-xs mt-3 w-[110px]">Trending Post</p>
						</div>
					))}
				</div>
			</section>

			{/* MAIN CONTENT */}

			<section className="container-custom mt-16">
				<div className="grid grid-cols-[3fr_1fr] gap-8">
					{/* LEFT */}

					<div>
						{/* NEWS LATEST */}

						<div className="bg-[#fde8b7] rounded-xl p-6">
							<h2 className="text-3xl font-bold mb-5">News Latest</h2>

							<div className="grid grid-cols-[2fr_1fr] gap-5">
								<Image
									src="/images/news-main.png"
									alt=""
									width={700}
									height={450}
									className="rounded-xl w-full"
								/>

								<div className="space-y-4">
									<Image
										src="/images/news-side1.png"
										alt=""
										width={250}
										height={150}
										className="rounded-xl"
									/>

									<Image
										src="/images/news-side2.png"
										alt=""
										width={250}
										height={150}
										className="rounded-xl"
									/>
								</div>
							</div>
						</div>

						{/* ALL LATEST */}

						<div className="bg-white rounded-xl p-6 mt-10">
							<h2 className="text-3xl font-bold mb-6">ALL Latest</h2>

							<div className="grid grid-cols-3 gap-5">
								<SmallCard image="/images/a1.png" />
								<SmallCard image="/images/a2.png" />
								<SmallCard image="/images/a3.png" />
							</div>
						</div>

						{/* HEALTH + LIFESTYLE */}

						<div className="bg-white rounded-xl mt-10 p-8">
							<div className="grid grid-cols-2 gap-12">
								<PostColumn title="Health Latest" />
								<PostColumn title="Lifestyle Latest" />
							</div>
						</div>

						{/* BOTTOM */}

						<div className="bg-white rounded-xl mt-10 p-8">
							<div className="grid grid-cols-3 gap-10">
								<MiniColumn title="Behaviour Latest" />
								<MiniColumn title="Breed Latest" />
								<MiniColumn title="Training Latest" />
							</div>
						</div>
					</div>

					{/* SIDEBAR */}

					<aside>
						<div className="card p-4">
							<Image
								src="/images/ad.png"
								alt=""
								width={300}
								height={400}
								className="rounded-lg"
							/>
						</div>

						<div className="card mt-6">
							<div className="bg-[#f04b3c] text-white p-4 rounded-t-xl font-semibold text-center">
								Recent Posts
							</div>

							<div className="p-4 space-y-4">
								{[1, 2, 3, 4].map((x) => (
									<div key={x} className="flex gap-3 items-center">
										<div className="w-12 h-12 rounded-full bg-gray-200" />
										<span className="text-sm">Recent Article</span>
									</div>
								))}
							</div>
						</div>

						<div className="card mt-6 p-4">
							<h3 className="text-center font-bold mb-4">Join Us</h3>

							<div className="space-y-3">
								<button className="w-full bg-blue-700 text-white py-3 rounded">
									Facebook
								</button>

								<button className="w-full bg-sky-500 text-white py-3 rounded">
									Twitter
								</button>

								<button className="w-full bg-pink-600 text-white py-3 rounded">
									Instagram
								</button>
							</div>
						</div>
					</aside>
				</div>
			</section>

			{/* NEWSLETTER */}

			<section className="container-custom mt-16">
				<div className="bg-[#fde8b7] rounded-xl py-12 px-10 text-center">
					<h2 className="text-4xl font-bold">Contact us today!</h2>

					<p className="text-gray-600 mt-2">We'd love to hear from you.</p>

					<div className="flex justify-center mt-8">
						<div className="bg-white rounded-full overflow-hidden flex w-[700px]">
							<input
								placeholder="NAME"
								className="flex-1 px-5 py-4 outline-none"
							/>

							<input
								placeholder="EMAIL"
								className="flex-1 px-5 py-4 outline-none border-l"
							/>

							<button className="bg-black text-white px-10">SIGN UP</button>
						</div>
					</div>
				</div>
			</section>

			{/* FOOTER */}

			<footer className="bg-black mt-16 text-white">
				<div className="container-custom py-16">
					<div className="grid grid-cols-3 gap-12">
						<div>
							<Image
								src="/images/logo-footer.png"
								alt=""
								width={180}
								height={50}
							/>

							<p className="text-sm text-gray-400 mt-5">
								Toronto Dog Spot connects dog lovers across the city.
							</p>
						</div>

						<div>
							<h3 className="font-bold mb-5">Toronto Dog Spot</h3>

							<ul className="space-y-3 text-sm text-gray-400">
								<li>About</li>
								<li>Contact</li>
								<li>Terms</li>
							</ul>
						</div>

						<div>
							<h3 className="font-bold mb-5">Follow Us</h3>

							<div className="space-y-4">
								<div className="flex gap-3 items-center">
									<FaFacebookF />
									<span>480 Followers</span>
								</div>

								<div className="flex gap-3 items-center">
									<FaInstagram />
									<span>285 Followers</span>
								</div>

								<div className="flex gap-3 items-center">
									<FaXTwitter />
									<span>4.7k Followers</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</main>
	);
}

function HeroCard({ image, title }: { image: string; title: string }) {
	return (
		<div>
			<Image
				src={image}
				alt=""
				width={500}
				height={600}
				className="rounded-xl w-full h-[500px] object-cover"
			/>

			<h3 className="font-bold text-xl mt-4">{title}</h3>
		</div>
	);
}

function SmallCard({ image }: { image: string }) {
	return (
		<div>
			<Image
				src={image}
				alt=""
				width={300}
				height={200}
				className="rounded-lg"
			/>

			<h3 className="font-semibold mt-3">Article Title</h3>
		</div>
	);
}

function PostColumn({ title }: { title: string }) {
	return (
		<div>
			<h2 className="text-3xl font-bold mb-8">{title}</h2>

			<div className="space-y-6">
				{[1, 2, 3].map((x) => (
					<div key={x} className="flex gap-4">
						<div className="w-[120px] h-[90px] rounded bg-gray-200" />

						<div>
							<h4 className="font-semibold">Post Title</h4>

							<p className="text-sm text-gray-500">Post description</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function MiniColumn({ title }: { title: string }) {
	return (
		<div>
			<h3 className="font-bold text-xl mb-6">{title}</h3>

			<div className="space-y-4">
				{[1, 2].map((x) => (
					<div key={x} className="flex gap-3">
						<div className="w-16 h-16 rounded bg-gray-200" />

						<p className="text-sm font-medium">Article Title</p>
					</div>
				))}
			</div>
		</div>
	);
}
